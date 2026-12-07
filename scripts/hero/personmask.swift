// Writes a grayscale PNG mask (white = person) for the input photo, using
// Apple's Vision foreground-instance segmentation. Usage: personmask in.ppm|jpg out.png
import Foundation
import Vision
import CoreImage
import ImageIO
import UniformTypeIdentifiers

let args = CommandLine.arguments
guard args.count == 3 else { fatalError("usage: personmask <in> <out.png>") }
let url = URL(fileURLWithPath: args[1])
guard let src = CGImageSourceCreateWithURL(url as CFURL, nil),
      let cg = CGImageSourceCreateImageAtIndex(src, 0, nil) else { fatalError("cannot read image") }

let request = VNGenerateForegroundInstanceMaskRequest()
let handler = VNImageRequestHandler(cgImage: cg, options: [:])
try handler.perform([request])
guard let result = request.results?.first else { fatalError("no foreground found") }
print("instances:", result.allInstances.count)
let buffer = try result.generateScaledMaskForImage(forInstances: result.allInstances, from: handler)

let ci = CIImage(cvPixelBuffer: buffer)
let ctx = CIContext()
let gray = CGColorSpaceCreateDeviceGray()
guard let out = ctx.createCGImage(ci, from: ci.extent, format: .L8, colorSpace: gray) else { fatalError("render failed") }
guard let dest = CGImageDestinationCreateWithURL(URL(fileURLWithPath: args[2]) as CFURL, UTType.png.identifier as CFString, 1, nil) else { fatalError("cannot write") }
CGImageDestinationAddImage(dest, out, nil)
CGImageDestinationFinalize(dest)
print("mask:", out.width, "x", out.height)
