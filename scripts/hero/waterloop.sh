#!/bin/zsh
# Render a seamless loop from the still photo: the person (and foliage) stay
# still and sharp, only the fine streaks of the waterfall fall downward.
# usage: HERO_WORK=<dir> waterloop.sh <name> <crop w:h:x:y> <out WxH> <crf> <ledge> <rightwater>
set -e
O=${HERO_WORK:?set HERO_WORK to the folder holding full.png and person.png}
name=$1; crop=$2; size=$3; crf=$4
# where the rock ledge starts (fraction of height) and where water continues
# down past it on the right (fraction of width)
ledge=$5; rightwater=$6
W=${size%x*}; H=${size#*x}
cd $O
FPS=30; SECS=8; N=$((FPS*SECS))
cw=${crop%%:*}; scale=$(echo "$W / $cw" | bc -l)

# static layers at target size: base photo, person mask
ffmpeg -v error -y -i full.png -vf "crop=$crop,scale=${W}:${H}:flags=lanczos" $name-base.png
ffmpeg -v error -y -i person.png -vf "crop=$crop,scale=${W}:${H}:flags=bilinear,format=gray" $name-person.png

# water mask: bright pixels (water) minus a softened person cutout, feathered
ffmpeg -v error -y -i $name-base.png -i $name-person.png -filter_complex "
[0:v]format=yuv444p,geq=lum='clip((lum(X,Y)-25)*255/30,0,255)*clip(1-(abs(cb(X,Y)-128)+abs(cr(X,Y)-128)-12)/10,0,1)*max(clip(($ledge*H-Y)/(0.05*H),0,1),clip((X-$rightwater*W)/(0.02*W),0,1))':cb=128:cr=128,extractplanes=y,erosion,gblur=sigma=1.5[w];
[1:v]negate,gblur=sigma=5[p];
[w][p]blend=all_mode=multiply,gblur=sigma=2.5,format=gray[m]" -map "[m]" $name-mask.png

# water texture: fine detail (high-pass) of a pure-water strip, mirrored so it
# tiles seamlessly, scaled to the photo's scale for this crop
tw=$(printf "%.0f" $(echo "1700*$scale" | bc -l)); th=$(printf "%.0f" $(echo "2200*$scale" | bc -l))
P=$((th*2))
ffmpeg -v error -y -i full.png -filter_complex "
[0:v]crop=1700:2200:700:100,scale=${tw}:${th}:flags=lanczos,format=gbrp,split[a][b];
[b]gblur=sigma=$(echo "8*$scale+1" | bc -l)[bl];
[a][bl]blend=all_mode=grainextract,crop=iw-40:ih-40:20:20,split[t1][t2];
[t2]vflip[t2f];[t1][t2f]vstack,split[c1][c2];[c2]hflip[c2f];[c1][c2f]hstack,split[d1][d2];[d1][d2]vstack" $name-tex.png
echo "texture period $P px over $SECS s"

# composite: blurred base + falling detail inside the water mask
ffmpeg -v error -y -loop 1 -framerate $FPS -t $SECS -i $name-base.png -loop 1 -framerate $FPS -t $SECS -i $name-tex.png -loop 1 -framerate $FPS -t $SECS -i $name-mask.png -filter_complex "
[0:v]format=gbrp,split[base][b2];
[b2]gblur=sigma=$(echo "5*$scale+1" | bc -l)[low];
[1:v]format=gbrp,crop=${W}:${H}:0:'$P-mod(n*$P/$N,$P)'[tex];
[low][tex]blend=all_mode=grainmerge[water];
[2:v]format=gray,scale=${W}:${H},format=gbrp[m];
[base][water][m]maskedmerge,format=yuv420p[out]" -map "[out]" -c:v libx264 -preset slow -crf $crf -profile:v high -an -movflags +faststart $name.mp4
ls -l $name.mp4 | awk '{print $5}'
