Promise.all([document.fonts.load('40px Ranchers').catch(() => { }), loadPhotos()]).then(() => { setReel(0); title(); requestAnimationFrame(loop); });
