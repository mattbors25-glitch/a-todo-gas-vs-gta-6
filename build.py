import subprocess,sys
V=sys.argv[1]  # clip original (no incluido en el repositorio)
# (duracion salida, inicio src, fin src, offset vertical en panel de juego)
S=[(2.6,0,1.2,20),(2.4,3.5,5.2,330),(2.6,5.2,7.05,250),(1.2,7.6,8.8,230),(1.7,8.8,10.5,220),(.95,10.5,11.45,220),(1.5,11.45,12.95,190),(.6,12.95,13.55,120),(.5,13.55,14.05,200),(1.95,14.05,16,310),(1.1,16,17.1,220),(2.3,17.1,19.4,390),(3.4,19.4,22.8,270),(4.15,22.8,26.95,260),(3.05,26.95,29.95,330)]
print(sum(s[0] for s in S))
f=f"[0:v]split={len(S)+1}[c0]"+''.join(f'[g{i}]' for i in range(len(S)))+';[c0]crop=954:530:0:35,scale=1080:600:flags=lanczos,setsar=1,fps=30,trim=duration=30[cam];'
for i,(d,a,b,y) in enumerate(S):
    f+=f"[g{i}]trim={a}:{b},setpts=(PTS-STARTPTS)*{d/(b-a):.5f},crop=954:424:0:{590+y},fps=30,tpad=stop_mode=clone:stop_duration=1,trim=duration={d},setpts=PTS-STARTPTS[s{i}];"
f+=''.join(f'[s{i}]' for i in range(len(S)))+f"concat=n={len(S)}[gg];[gg]scale=1080:480:flags=lanczos,eq=gamma=1.5:saturation=1.2:contrast=1.08,setsar=1,tpad=stop_mode=clone:stop_duration=1,fps=30,trim=duration=30[game];"
f+="[cam][game]vstack,pad=1080:1920:0:0:black[bg];[bg][1:v]overlay=format=auto,format=yuv420p[v];"
f+="[0:a]aresample=48000,volume=-3dB,apad,atrim=duration=30,asplit[vo][k];[2:a]volume=0.8[fx];[3:a]volume=0.75[mu];[fx][mu]amix=2:normalize=0[bed];[bed][k]sidechaincompress=threshold=0.03:ratio=5:attack=8:release=250[bd];[vo][bd]amix=2:normalize=0,loudnorm=I=-14:TP=-1.5:LRA=9,aresample=48000[a]"
out=sys.argv[2] if len(sys.argv)>2 else 'gta6_vs_a_todo_gas_7.mp4'
subprocess.run(['ffmpeg','-v','error','-y','-i',V,'-framerate','30','-i','o/f%04d.png','-i','fx.wav','-i','mu.wav','-filter_complex',f,'-map','[v]','-map','[a]','-t','30','-r','30','-c:v','libx264','-crf','17','-preset','medium','-maxrate','16M','-bufsize','24M','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-c:a','aac','-b:a','256k','-movflags','+faststart',out],check=True)
