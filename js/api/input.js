//> GameInput constructor
function GameInput () {

	// Prevent default behaviour
	this.PreventDefault = false;

	// Listen to mouse and keyboard events (desktop)
	document.addEventListener('mousemove',  (e) => {this.onMouseMove(e);});
	document.addEventListener('mousedown',  (e) => {this.onMouseDown(e);});
	document.addEventListener('mouseup',    (e) => {this.onMouseUp(e);});
	document.addEventListener('keydown',    (e) => {this.onKeyDown(e);});

	// Listen to touch events
	document.addEventListener('touchstart',  (e) => {this.onTouchStart(e);});
	document.addEventListener('touchmove',   (e) => {this.onTouchMove(e);});
	document.addEventListener('touchend',    (e) => {this.onTouchEnd(e);});
	document.addEventListener('touchcancel', (e) => {this.onTouchCancel(e);});

	// Last events
	this.Last      = {};
	this.Last.Up   = 0;
	this.Last.Down = 0;

} // Constructor


//> GameInput.ValidateUp
GameInput.prototype.ValidateUp = function() {

	let now = Date.now();
	let dt  = now - this.Last.Up;
	this.Last.Up = now;
	return dt > 400;

};


//> GameInput.onMouseDown
GameInput.prototype.onMouseDown = function(e) {

	if (this.PreventDefault) { e.preventDefault(); }
	GAME.OnInputDown(0, e.clientX, e.clientY);
	
};


//> GameInput.onMouseMove
GameInput.prototype.onMouseMove = function(e) {

	if (this.PreventDefault) { e.preventDefault(); }
	GAME.OnInputMove(0, e.clientX, e.clientY);
	
};


//> GameInput.onMouseUp
GameInput.prototype.onMouseUp = function(e) {

	if (this.PreventDefault) { e.preventDefault(); }
	if (this.ValidateUp()) {
		GAME.OnInputUp(0, e.clientX, e.clientY);
	}

};


//> GameInput.onKeyDown
GameInput.prototype.onKeyDown = function(e) {

	GAME.OnKeyDown(e.key);
	
};


//> GameInput.onTouchStart
GameInput.prototype.onTouchStart = function(e) {

	// Prevent browser default behavior
	if (this.PreventDefault) { e.preventDefault(); }

	// Touches
	let touch;
	for (let i=0; i<e.changedTouches.length; i++) {
		touch = e.changedTouches[i];
		GAME.OnInputDown(touch.identifier, touch.clientX, touch.clientY);
	}
	
}; // onTouchStart


//> GameInput.onTouchMove
GameInput.prototype.onTouchMove = function(e) {

	// Prevent browser default behavior
	if (this.PreventDefault) { e.preventDefault(); }
	
	// Touches
	let touch;
	for (let i=0; i<e.changedTouches.length; i++) {

		touch = e.changedTouches[i];
		GAME.OnInputMove(touch.identifier, touch.clientX, touch.clientY);
		
	}
	
};


//> GameInput.onTouchEnd
GameInput.prototype.onTouchEnd = function(e) {

	// Prevent browser default behavior
	if (this.PreventDefault) { e.preventDefault(); }
	if (this.ValidateUp()) {

		// Touches
		let touch;
		for (let i=0; i<e.changedTouches.length; i++) {
			touch = e.changedTouches[i];
			GAME.OnInputUp(touch.identifier, touch.clientX, touch.clientY);
		}

	}

};


//> GameInput.onTouchCancel
GameInput.prototype.onTouchCancel = function(e) {

	// Prevent browser default behavior
	if (this.PreventDefault) { e.preventDefault(); }
	if (this.ValidateUp()) {

		// Touches
		let touch;
		for (let i=0; i<e.changedTouches.length; i++) {
			touch = e.changedTouches[i];
			GAME.OnInputUp(touch.identifier, touch.clientX, touch.clientY);
		}

	}
	GAME.OnInputCancelled();

};