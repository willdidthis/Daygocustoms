YOUR OWN SOUND EFFECTS (Higgsfield or anything else)
====================================================

The game makes all of these sounds by itself. To swap one for your own recording:

1. Make the sound in your own Higgsfield account and save it as an .mp3 (or .wav / .ogg).
2. Put the file in this "sounds" folder.
3. Open sounds.json in Notepad and list it. The name on the left has to be one from the
   lists below. Example with three of them:

   {
     "splash": "splash.mp3",
     "snow": "snow-crunch.mp3",
     "rain": "rain.mp3"
   }

4. Commit and push. Anything you don't list keeps the built-in sound.
   (It works on the website, not when you open daygo.html by double-clicking it.)

LOOPS (play over and over: 5 to 15 seconds, no clear start or end)
  name     what to ask for
  rain     steady rain on a truck roof and gravel, seamless loop
  wind     wind rushing past a moving truck, seamless loop
  breeze   light breeze outdoors, seamless loop
  leaves   wind in pine trees and leaves, seamless loop
  water    tires driving through deep water, seamless loop
  brook    small rocky stream up close, seamless loop
  ice      studded tires rolling on ice, seamless loop
  snow     tires crunching over packed snow, seamless loop
  mud      off-road tires churning wet mud, seamless loop
  sand     tires digging through dry sand, seamless loop
  gravel   tires on a gravel road, small stones popping, seamless loop
  roar     big off-road tires humming on pavement, seamless loop

ONE-SHOTS (play once: under 2 seconds)
  splash   truck hitting a puddle at speed, one big splash
  creak    frozen lake ice cracking under weight
  crash    your vehicle's sheet metal folding in a crash
  slam     the heavy thud under a crash
  glass    a window breaking
  metal    a bullet hitting metal
  hard     a bullet hitting rock or concrete
  soft     a bullet hitting dirt or wood

Silence at the ends is trimmed and loops are blended by the game, so the files don't
need any editing first. Made with Higgsfield so far: splash, crash, slam, glass, creak, snow.