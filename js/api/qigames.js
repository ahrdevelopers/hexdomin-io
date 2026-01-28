// utility classes


let ALLOWED_NAME = "< >.&':_.+=-$#@!()*?¿.0123456789.abcdefghijklmnopqrstuvwxyz.ABCDEFGHIJKLMNOPQRSTUVWXYZ.èéêë.ÉÈËÊ.áàâäã.ÁÀÂÄÃ.íìîï.ÍÌÎÏ.óòôöõ.ÓÒÔÖÕ.úùûü.ÚÙÛÜ.ñÑ.çÇ.ÿŸýÝ";
function restrict_name(input) {

	let safe = "";
	for (let i=0; i<input.value.length; i++) {
		let c = input.value.charAt(i);
		if (ALLOWED_NAME.indexOf(c) !== -1) {
			safe += c;
		}
	}
	input.value = safe;

}


// validate_email
function validate_email (email) {

	// Too short
	if (email.length < 6) {return false;}

	// @
	let parts = email.split("@");
	if (parts.length !== 2) {return false;}
	let address = parts[0];
	let domain  = parts[1];

	// Address
	if (address.length < 1) {return false;}

	// Domain
	parts = domain.split('.');
	if (parts.length    < 2) {return false;}
	if (parts[0].length < 1) {return false;}
	if (parts[1].length < 1) {return false;}

	// Valid
	return true;

} // validate_email


//> name_encode
function name_encode(name) {

	let safe = name;
    //
	safe = replace_all(safe,  ";", "{59}");
	safe = replace_all(safe,  "&", "{38}");
    safe = replace_all(safe,  ",", "{44}");
	safe = replace_all(safe,  ":", "{58}");
	safe = replace_all(safe,  "_", "{95}");
	safe = replace_all(safe,  "'", "{39}");
	safe = replace_all(safe,  "=", "{61}");
	//
	return safe;

}


//> name_decode
function name_decode(name) {

	let safe = name;
	//
	safe = replace_all(safe, "{59}", ";");
	safe = replace_all(safe, "{38}", "&");
    safe = replace_all(safe, "{44}", ",");
    safe = replace_all(safe, "{58}", ":");
	safe = replace_all(safe, "{95}", "_");
	safe = replace_all(safe, "{39}", "'");
	safe = replace_all(safe, "{61}", "=");
	//
	return safe;

}


//> replace_all
function replace_all(txt1, src, r) {

	let done = false;
	let txt2 = txt1.replace(src, r);
	while (!done) {
		if (txt2 === txt1) {
			done = true;
		} else {
			txt1 = txt2;
			txt2 = txt1.replace(src, r);
		}
	}
	return txt2;

}


//> GameCallback
function GameCallback (context, handler_ok, handler_err) {

	this.context = context;
	this.hdl_ok  = handler_ok;
	this.hdl_err = handler_err;

}


//> GameCallback.call
GameCallback.prototype.call = function(data1, data2) {

	if (this.hdl_ok != null && this.context != null) {
		this.hdl_ok.call(this.context, data1, data2);
	}

};


//> GameCallback.ok
GameCallback.prototype.ok = function(data1, data2) {

	if (this.hdl_ok != null && this.context != null) {
		this.hdl_ok.call(this.context, data1, data2);
	}

};


//> GameCallback.err
GameCallback.prototype.err = function(data1, data2) {

	if (this.hdl_err != null && this.context != null) {
		this.hdl_err.call(this.context, data1, data2);
	}

};


//*********************************************************
// GameLocalData constructor
//*********************************************************
function GameLocalData () {
	
	this.Enabled = typeof(Storage) !== "undefined";
	if (this.Enabled) {
		
		try {
			this.Data = window.localStorage;
		} catch(e) {
			console.log("! unable to access window.localStorage");
  			this.Enabled = false;
		}
		
	}
	
}


//*********************************************************
// GameLocalData.set
//*********************************************************
GameLocalData.prototype.set = function(key, value) {
	
	if (!this.Enabled) {return;}
	try {
		this.Data.setItem(key, value);
	} catch(e) {
		console.log("! unable to write value in Storage");
	}
	
};


//*********************************************************
// GameLocalData.get
//*********************************************************
GameLocalData.prototype.get = function(key, defaultvalue) {
	
	if (!this.Enabled) {return defaultvalue;}
	//
	let val = null;
	try {
		val = this.Data.getItem(key);
	} catch(e) {
		console.log("! unable to read value from Storage");
	}
	if (val === null) {
		return defaultvalue;
	} else {
		return val;	
	}
	
};


//*********************************************************
// GameLocalData.getInt
//*********************************************************
GameLocalData.prototype.getInt = function(key, defaultvalue) {
	
	return parseInt(this.get(key, defaultvalue));
	
};


//*********************************************************
// GameClock constructor
//*********************************************************
function GameClock () {
	
	this.Events    = [];
	this.Listeners = [];
	this.CleanTime = 10;
	
}


//*********************************************************
// GameClock.pulse
//*********************************************************
GameClock.prototype.pulse = function(deltatime) {
	
	// Listeners
	let i;
	for (i=0; i<this.Listeners.length; i++) {
		if (this.Listeners[i].Active) {
			this.Listeners[i].Handler.call(this.Listeners[i].Context, deltatime);
		}
	}
	
	// Events
	let c = this.Events.length;
	for (i=0; i<c; i++) {
		this.Events[i].pulse(deltatime);
	}
	
	// Cleanup
	this.CleanTime -= deltatime;
	if (this.CleanTime <= 0) {
		
		// Listeners
		let listeners = [];
		for (i=0; i<this.Listeners.length; i++) {
			if (this.Listeners[i].Active) {
				listeners.push(this.Listeners[i]);
			}
		}
		this.Listeners = listeners;
		
		// Events
		let events = [];
		for (i=0; i<this.Events.length; i++) {
			if (this.Events[i].Active) {
				events.push(this.Events[i]);
			}
		}
		this.Events = events;
		
		// Next cleanup in...
		this.CleanTime = 10;
	}
	
};


//*********************************************************
// GameClock.addListener
//*********************************************************
GameClock.prototype.addListener = function(context, handler) {

	let listener = new ClockListener(context, handler);
	this.Listeners.push(listener);
	return listener;
	
};


//*********************************************************
// GameClock.evt
//*********************************************************
GameClock.prototype.evt = function(delay, context, handler, data) {

	if (this.Events.length > 10000) {
		console.log("Too many events ???");
		return;
	}
	let evt = new GameClockEvent(delay, context, handler, data);
	this.Events.push(evt);
	return evt;
	
};


//*********************************************************
// ClockListener constructor
//*********************************************************
function ClockListener (context, handler) {
	
	this.Active  = true;
	this.Context = context;
	this.Handler = handler;
	
}


//*********************************************************
// ClockListener.cancel
//*********************************************************
ClockListener.prototype.cancel = function() {
	
	this.Active = false;
	
};


//*********************************************************
// GameClockEvent constructor
//*********************************************************
function GameClockEvent (delay, context, handler, data) {
	
	this.Active  = true;
	this.Delay   = delay;
	this.Context = context;
	this.Handler = handler;
	this.Data    = data;
	
}


//*********************************************************
// GameClockEvent.pulse
//*********************************************************
GameClockEvent.prototype.pulse = function(deltatime) {
	
	if (this.Active) {
		this.Delay -= deltatime;
		if (this.Delay <= 0) {
			this.Handler.call(this.Context, this.Data);
			this.Active = false;
		}
	}
	
};


//*********************************************************
// GameClockEvent.cancel
//*********************************************************
GameClockEvent.prototype.cancel = function() {
	
	this.Active = false;
	
};


//> GameEasing constructor
function GameEasing () {
	
	this.CleanTime = 10;
	this.Motions   = [];
	
}


//> GameEasing.pulse
GameEasing.prototype.pulse = function(deltatime) {
	
	// Motions
	let i;
	let c = this.Motions.length;
	for (i=0; i<c; i++) {
		if (this.Motions[i].Active) {
			this.Motions[i].pulse(deltatime);
		}
	}
	
	// Cleanup
	this.CleanTime -= deltatime;
	if (this.CleanTime <= 0) {
		
		// Motions
		let motions = [];
		for (i=0; i<this.Motions.length; i++) {
			if (this.Motions[i].Active) {
				motions.push(this.Motions[i]);
			}
		}
		this.Motions = motions;
		
		// Next cleanup in...
		this.CleanTime = 10;
	}
	
};


//> GameEasing.motion
GameEasing.prototype.motion = function(formula, context, handler, val1, val2, delay, elastiddelta, data) {

	if (!GAME.Focus) {
		//console.log("[!] Easing motion while focus is out");
	}

	if (this.Motions.length > 10000) {
		console.log("[!] GameEasing.motion limit reached");
		handler.call(context, val2, true, data);
		return;
	}

	let motion = new GameEasingMotion(formula, context, handler, val1, val2, delay, elastiddelta, data);
	this.Motions.push(motion);
	return motion;
	
};


//> easing_linear
function easing_linear (t, b, c, d) {
	
	return c * t / d + b;
	
}


//> easing_quad_in
function easing_quad_in(t, b, c, d) {
	
	t /= d;
	return c*t*t + b;
	
}


//*********************************************************
// easing_quad_out
//*********************************************************
function easing_quad_out(t, b, c, d) {
	
	t /= d;
	return -c * t*(t-2) + b;
	
}


//*********************************************************
// easing_quad_in_out
//*********************************************************
function easing_quad_in_out(t, b, c, d) {
	
	t /= d/2;
	if (t < 1) {return c/2*t*t + b;}
	t--;
	return -c/2 * (t*(t-2) - 1) + b;
	
}


//> GameEasingMotion constructor
function GameEasingMotion (formula, context, handler, val1, val2, delay, elasticdelta, data) {
	
	if (elasticdelta === undefined) {elasticdelta = 0;}
	//
	this.Active  = true;
	this.Done    = false;
	//
	this.Formula = formula;
	this.Context = context;
	this.Handler = handler;
	this.Data    = data;
	//
	this.Time    = 0;
	this.Delay   = delay;
	this.Val1    = val1;
	this.Val2    = val2;
	this.Delta   = val2 - val1;
	this.eDelta  = elasticdelta;
	//
	
	//
	if (elasticdelta !== 0) {
		let absdelta = Math.abs(elasticdelta);
		if (elasticdelta > 0) {
			this.Delta = this.Delta + absdelta + absdelta;
		} else {
			this.Delta = this.Delta - absdelta - absdelta;
		}
	}
	
}


//> GameEasingMotion.pulse
GameEasingMotion.prototype.pulse = function(deltatime) {

	if (!this.Active) {return;}
	//
	this.Time += deltatime;
	//
	if (this.Time >= this.Delay) {
		this.Time = this.Delay;
		this.Done = true;
		this.Active = false;
	}
	//
	let val = this.Formula(this.Time, this.Val1, this.Delta, this.Delay);
	//
	if (this.eDelta > 0) {
		if (val > this.Val2 + this.eDelta) {
			val = this.Val2 + this.eDelta + this.Val2 + this.eDelta - val;
		}
	}
	//
	if (this.eDelta < 0) {
		if (Math.abs(val - this.Val1) < Math.abs(this.eDelta)) {
			val = this.Val1 - (val - this.Val1);
		} else {
			val = val - this.eDelta - this.eDelta;
		}
	}
	//
	this.Handler.call(this.Context, val, this.Done, this.Data);
	
};


//> GameEasingMotion.cancel
GameEasingMotion.prototype.cancel = function() {
	
	this.Active = false;
	
};


//> UICanvas constructor
function UICanvas () {

	// Element type
	this.Type = "Canvas";

	// PIXI Container
	this.Root = new PIXI.Container();
	PIXIAPP.stage.addChild(this.Root);

	// Defaults
	this.Width   = 1400;
	this.Height  = 900;
	this.Widgets = [];

	// Component Global GUI pos (relative to screen center)
	this.uipos = {x:0,y:0};

	// ResetScale registration
	this.ScaleElements = [];

}


//> UICanvas.ResetScale
UICanvas.prototype.ResetScale = function(w, h, scale) {
	
	// Height
	this.Width  = w;
	this.Height = h;
	
	// Scale
	this.Root.scale.set(scale, scale);
	
	// Position root in the middle
	this.Root.x = SCREEN.w * 0.5;
	this.Root.y = SCREEN.h * 0.5;
	
	// Reset widgets positions within canvas
	// Fullscreen widgets need to update as well
	for (let i=0; i<this.Widgets.length; i++) {this.Widgets[i].Reset();}

	// Registered elements
	for (let i=0; i<this.ScaleElements.length; i++) {this.ScaleElements[i].ResetScale();}

};


//> UICanvas.RegisterToScaleEvent
//: elements must implement ResetScale()
UICanvas.prototype.RegisterToScaleEvent = function(element) {

	this.ScaleElements.push(element);

};


//> UICanvas.RegisterToScaleEvent
//: elements must implement ResetScale()
UICanvas.prototype.UnregisterToScaleEvent = function(element) {

	let i = this.ScaleElements.indexOf(element);
	if (i !== -1) {
		this.ScaleElements.splice(i,1);
	}

};


//> UICanvas.onInputDown
UICanvas.prototype.onInputDown = function(touchindex, x, y) {
	
	let hit = false;
	//
	let ws = [];
	let c = this.Widgets.length;
	let i;
	for (i=0; i<c; i++) {ws.push(this.Widgets[i]);}
	//
	c = ws.length;
	for (i=0; i<c; i++) {
		if (ws[i].onInputDown(touchindex, x, y)) {
			hit = true;
		}
	}
	return hit;
	
};


//> UICanvas.onInputMove
UICanvas.prototype.onInputMove = function(touchindex, x, y) {

	let hit = false;
	//
	let ws = [];
	let c = this.Widgets.length;
	let i;
	for (i=0; i<c; i++) {ws.push(this.Widgets[i]);}
	//
	c = ws.length;
	for (i=0; i<c; i++) {
		if (ws[i].onInputMove(touchindex, x, y)) {
			hit = true;
		}
	}
	return hit;
	
};


//> UICanvas.onInputUp
UICanvas.prototype.onInputUp = function(touchindex, x, y) {

	let hit = false;
	//
	let ws = [];
	let c = this.Widgets.length;
	let i;
	for (i=0; i<c; i++) {ws.push(this.Widgets[i]);}
	//
	c = ws.length;
	for (i=0; i<c; i++) {
		if (ws[i].onInputUp(touchindex, x, y)) {
			hit = true;
		}
	}
	return hit;
	
};


//> UICanvas.createWidget
UICanvas.prototype.createWidget = function(w, h, x, y, pivotx, pivoty, anchorx, anchory) {

	let widget = new UIWidget(this, w, h, x, y, pivotx, pivoty, anchorx, anchory);
	this.Widgets.push(widget);
	this.Root.addChild(widget.Root);
	return widget;
	
};


// UICanvas.remWidget
UICanvas.prototype.remWidget = function(widget) {

	let i = this.Widgets.indexOf(widget);
	if (i >= 0) {this.Widgets.splice(i,1);}
	//
	this.Root.removeChild(widget.Root);
	
};


//> UIWidget constructor
function UIWidget (parent, w, h, x, y, pivotx, pivoty, anchorx, anchory) {

	// Status
	this.alive  = true;
	this.active = true;
	this.hidden = false;

	if (x       === undefined) {x       = 0;}
	if (y       === undefined) {y       = 0;}
	if (pivotx  === undefined) {pivotx  = 0.5;}
	if (pivoty  === undefined) {pivoty  = 0.5;}
	if (anchorx === undefined) {anchorx = 0.5;}
	if (anchory === undefined) {anchory = 0.5;}
	//
	this.Type    = "Widget";
	this.Parent  = parent;                    // UICanvas or UIWidget
	this.Root    = new PIXI.Container();
	this.Width   = w;
	this.Height  = h;
	
	this.PivotX  = pivotx;
	this.PivotY  = pivoty;
	this.AnchorX = anchorx;
	this.AnchorY = anchory;
	//
	this.CenterOffsetX = 0;
	this.CenterOffsetY = 0;
	//
	this.Widgets  = [];
	this.Images   = [];
	this.Buttons  = [];
	this.Texts    = [];
	//
	this.IsFullScreen = false;
	this.IsFullHeight = false;
	this.IsFullWidth  = false;

	// Component Global GUI pos (relative to screen center)
	this.uipos = {x:0,y:0};

	//
	this.X = x;
	this.Y = y;
	this.setAnchoredPos(x,y);
	
} // UIWidget constructor


//> UIWidget.setAnchoredPos
UIWidget.prototype.setAnchoredPos = function(x, y) {

	if (!this.alive) {return;}
	//
	if (x !== undefined) {this.X = x;}
	if (y !== undefined) {this.Y = y;}
	//
	if (this.Parent == null) {return;}
	if (this.Parent.Type === "Canvas") {
		this.Root.x = this.X + ((-0.5 + this.AnchorX) * this.Parent.Width)  + ((0.5 - this.PivotX) * this.Width);
		this.Root.y = this.Y + ((-0.5 + this.AnchorY) * this.Parent.Height) + ((0.5 - this.PivotY) * this.Height);
	} else {
		this.Root.x = this.X + ((-0.5 + this.AnchorX) * this.Parent.Width)  + ((0.5 - this.PivotX) * this.Width);
		this.Root.y = this.Y + ((-0.5 + this.AnchorY) * this.Parent.Height) + ((0.5 - this.PivotY) * this.Height);
	}

	// Component Global GUI pos (relative to screen center)
	this.uipos.x = this.Parent.uipos.x + this.Root.x;
	this.uipos.y = this.Parent.uipos.y + this.Root.y;

};


// UIWidget.setFullScreen
UIWidget.prototype.setFullScreen = function() {

	this.IsFullScreen = true;
	this.Reset();
	
};


// UIWidget.setFullHeight
UIWidget.prototype.setFullHeight = function() {

	this.IsFullHeight = true;
	this.Reset();

};


// UIWidget.setFullWidth
UIWidget.prototype.setFullWidth = function() {

	this.IsFullWidth = true;
	this.Reset();

};


//> UIWidget.Reset
UIWidget.prototype.Reset = function() {

	// Alive?
	if (!this.alive) {return;}

	// Full screen
    if (this.IsFullScreen) { this.Width  = GUI.RW; this.Height = GUI.RH; }
	if (this.IsFullHeight) { this.Height = GUI.RH; }
	if (this.IsFullWidth)  { this.Width  = GUI.RW; }

    // Reset anchored position
	this.setAnchoredPos();

    // Child widgets
    let i;
    for (i=0; i<this.Widgets.length;  i++) {this.Widgets[i].Reset();}

    // Child elements
    for (i=0; i<this.Images.length;   i++) {this.Images[i].setAnchoredPos();}
    for (i=0; i<this.Buttons.length;  i++) {this.Buttons[i].setAnchoredPos();}
    for (i=0; i<this.Texts.length;    i++) {this.Texts[i].setAnchoredPos();}
	for (i=0; i<this.Texts.length;    i++) {this.Texts[i].resetScale();}
	
};


//> UIWidget.SetVisible
UIWidget.prototype.SetVisible = function(visible) {

	if (!this.alive) {return;}
	this.active = visible;
	this.hidden = !visible;
	this.Root.visible = visible;

};


// UIWidget.BringToTop
UIWidget.prototype.BringToTop = function() {

	if (!this.alive) {return;}
	let p = this.Parent.Root;
	p.setChildIndex(this.Root, p.children.length-1);

};


//> UIWidget.IsPointWithin
UIWidget.prototype.IsPointWithin = function(uiloc) {

	// Alive?
	if (!this.alive) {return false;}

	// Anchor offset x,y
	let aox = (-0.5 + this.AnchorX) * this.Parent.Width;
	let aoy = (-0.5 + this.AnchorY) * this.Parent.Height;

	let x1 = aox + this.X + (-this.PivotX * this.Width);
	let x2 = aox + this.X + ((1 - this.PivotX) * this.Width);
	let y1 = aoy + this.Y + (-this.PivotY * this.Height);
	let y2 = aoy + this.Y + ((1 - this.PivotY) * this.Height);

	//
	if (uiloc.x < x1) {return false;}
	if (uiloc.x > x2) {return false;}
	if (uiloc.y < y1) {return false;}
	if (uiloc.y > y2) {return false;}
	//
	return true;

};


//> UIWidget.onInputDown
UIWidget.prototype.onInputDown = function(touchindex, x, y) {

	// Alive?
	if (!this.alive) {return false;}

	// Widget is active?
	if (!this.active) {return false;}

	x = x - this.Root.x;
	y = y - this.Root.y;
	//
	let hit = false;
	//
	let i;
	let c;
	let ws = [];
	let bs = [];
	let cw = this.Widgets.length;
	for (i=0; i<cw; i++) {ws.push(this.Widgets[i]);}
	let cb = this.Buttons.length;
	for (i=0; i<cb; i++) {bs.push(this.Buttons[i]);}
	//
	for (i=0; i<cw; i++) {
		if (ws[i].onInputDown(touchindex, x, y)) {
			hit = true;
		}
	}
	//
	for (i=0; i<cb; i++) {
		if (bs[i].onInputDown(touchindex, x, y)) {
			hit = true;
		}
	}
	//
	return hit;
	
};


//> UIWidget.onInputMove
UIWidget.prototype.onInputMove = function(touchindex, x, y) {

	// Alive?
	if (!this.alive) {return false;}

	// Widget is active?
	if (!this.active) {return false;}

	x = x - this.Root.x;
	y = y - this.Root.y;
	//
	let hit = false;
	//
	let i;
	let c;
	let ws = [];
	let bs = [];
	let cw = this.Widgets.length;
	for (i=0; i<cw; i++) {ws.push(this.Widgets[i]);}
	let cb = this.Buttons.length;
	for (i=0; i<cb; i++) {bs.push(this.Buttons[i]);}
	//
	for (i=0; i<cw; i++) {
		if (ws[i].onInputMove(touchindex, x, y)) {
			hit = true;
		}
	}
	//
	for (let i=0; i<cb; i++) {
		if (bs[i].onInputMove(touchindex, x, y)) {
			hit = true;
		}
	}
	//
	return hit;
	
};


//> UIWidget.onInputUp
UIWidget.prototype.onInputUp = function(touchindex, x, y) {

	// Alive?
	if (!this.alive) {return false;}

	// Widget is active?
	if (!this.active) {return;}

	x = x - this.Root.x;
	y = y - this.Root.y;
	//
	let hit = false;
	//
	let i;
	let c;
	let ws = [];
	let bs = [];
	let cw = this.Widgets.length;
	for (i=0; i<cw; i++) {ws.push(this.Widgets[i]);}
	let cb = this.Buttons.length;
	for (i=0; i<cb; i++) {bs.push(this.Buttons[i]);}
	//
	for (i=0; i<cw; i++) {
		if (ws[i].onInputUp(touchindex, x, y)) {
			hit = true;
		}
	}
	//
	for (i=0; i<cb; i++) {
		if (bs[i].onInputUp(touchindex, x, y)) {
			hit = true;
		}
	}
	//
	return hit;
	
};


//> UIWidget.createWidget
UIWidget.prototype.createWidget = function(w, h, x, y, pivotx, pivoty, anchorx, anchory) {
	
	// Child widget
	let widget = new UIWidget(this, w, h, x, y, pivotx, pivoty, anchorx, anchory);
	this.Widgets.push(widget);
	this.Root.addChild(widget.Root);
	return widget;
	
};


//> UIWidget.remWidget
UIWidget.prototype.remWidget = function(widget) {

	if (!this.alive) {return false;}
	//
	let i = this.Widgets.indexOf(widget);
	if (i >= 0) {this.Widgets.splice(i,1);}
	//
	this.Root.removeChild(widget.Root);
	
};


//> UIWidget.createImage
UIWidget.prototype.createImage = function(texture, x, y, scale, pivotx, pivoty, anchorx, anchory) {
	
	if (x       === undefined) {x       = 0;}
	if (y       === undefined) {y       = 0;}
	if (scale   === undefined) {scale   = 1;}
	if (pivotx  === undefined) {pivotx  = 0.5;}
	if (pivoty  === undefined) {pivoty  = 0.5;}
	if (anchorx === undefined) {anchorx = 0.5;}
	if (anchory === undefined) {anchory = 0.5;}
	//
	let img = new UIImage(this, texture, x, y, scale, pivotx, pivoty, anchorx, anchory);
	this.Images.push(img);
	this.Root.addChild(img.Sprite);
	//
	return img;
	
};


//> UIWidget.remImage
UIWidget.prototype.remImage = function(img) {

	if (!this.alive) {return false;}
	let i = this.Images.indexOf(img);
	if (i >= 0) {this.Images.splice(i,1);}
	
};


//> UIWidget.createText
UIWidget.prototype.createText = function(text, style, x, y, pivotx, pivoty, anchorx, anchory) {
	
	if (x       === undefined) {x       = 0;}
	if (y       === undefined) {y       = 0;}
	if (pivotx  === undefined) {pivotx  = 0.5;}
	if (pivoty  === undefined) {pivoty  = 0.5;}
	if (anchorx === undefined) {anchorx = 0.5;}
	if (anchory === undefined) {anchory = 0.5;}
	//
	let txt = new UIText(this, text, style, x, y, pivotx, pivoty, anchorx, anchory);
	this.Texts.push(txt);
	this.Root.addChild(txt.Field);
	//
	return txt;
	
};


//> UIWidget.remText
UIWidget.prototype.remText = function(txt) {

	if (!this.alive) {return false;}
	let i = this.Texts.indexOf(txt);
	if (i >= 0) {this.Texts.splice(i,1);}
	
};


//> UIWidget.createButton
UIWidget.prototype.createButton = function(context, handler, tex_out, tex_over, tex_down, x, y, scale, pivotx, pivoty, anchorx, anchory) {
	
	if (x       === undefined) {x       = 0;}
	if (y       === undefined) {y       = 0;}
	if (scale   === undefined) {scale   = 1;}
	if (pivotx  === undefined) {pivotx  = 0.5;}
	if (pivoty  === undefined) {pivoty  = 0.5;}
	if (anchorx === undefined) {anchorx = 0.5;}
	if (anchory === undefined) {anchory = 0.5;}
	//
	let btn = new UIButton(this, context, handler, tex_out, tex_over, tex_down, x, y, scale, pivotx, pivoty, anchorx, anchory);
	this.Buttons.push(btn);
	this.Root.addChild(btn.Sprite);
	//
	return btn;
	
};


//> UIWidget.remButton
UIWidget.prototype.remButton = function(img) {

	if (!this.alive) {return false;}
	let i = this.Images.indexOf(img);
	if (i >= 0) {this.Images.splice(i,1);}
	
};


//> UIWidget.popIn
UIWidget.prototype.popIn = function() {

	if (this.Root == null) {return;}
	this.Root.scale.set(0.01, 0.01);
	GAME.Easing.motion(easing_quad_in_out, this, this.popInSome, 0.01, 1, 0.4, 0.4);
	
};


//> UIWidget.popInSome
UIWidget.prototype.popInSome = function(scale, done) {

	if (!this.alive) {return false;}
	if (this.Root == null) {return;}
	this.Root.scale.set(scale, scale);
	
};


//> UIWidget.popOut
UIWidget.prototype.popOut = function() {

	if (this.Root == null) {return;}
	this.Root.scale.set(1, 1);
	GAME.Easing.motion(easing_quad_in_out, this, this.popOutSome, 1, 0.1, 0.4, 0);

};


//> UIWidget.popOutSome
UIWidget.prototype.popOutSome = function(scale, done) {

	if (!this.alive) {return false;}
	if (this.Root == null) {return;}
	this.Root.scale.set(scale, scale);
	if (done) {
		this.SetVisible(false);
	}

};


// UIWidget.TranslateTo
UIWidget.prototype.TranslateTo = function(x, y, delay) {

	if (this.SlideMotion != null) {
		this.SlideMotion.cancel();
		this.SlideMotion = null;
	}
	this.SlideFrom   = {x:this.X, y:this.Y};
	this.SlideDelta  = {x:x-this.X, y:y-this.Y};
	this.SlideMotion = GAME.Easing.motion(easing_linear, this, this.TranslateSome, 0, 1, delay);

};


//> UIWidget.Translate
UIWidget.prototype.Translate = function(dx, dy, delay) {

	if (this.SlideMotion != null) {
		this.SlideMotion.cancel();
		this.SlideMotion = null;
	}
	this.SlideFrom   = {x:this.X, y:this.Y};
	this.SlideDelta  = {x:dx, y:dy};
	this.SlideMotion = GAME.Easing.motion(easing_linear, this, this.TranslateSome, 0, 1, delay);

};


//> UIWidget.CancelSlideMotion
UIWidget.prototype.CancelSlideMotion = function() {

	if (this.SlideMotion != null) {
		this.SlideMotion.cancel();
		this.SlideMotion = null;
	}

};


//> UIWidget.TranslateSome
UIWidget.prototype.TranslateSome = function(val, done) {

	if (!this.alive) {return;}
	this.X = this.SlideFrom.x + (this.SlideDelta.x * val);
	this.Y = this.SlideFrom.y + (this.SlideDelta.y * val);
	this.setAnchoredPos();
	if (done) {this.Reset();}

};


//> UIWidget.destroy
UIWidget.prototype.destroy = function() {

	if (!this.alive) {return;}
	this.alive  = false;
	this.active = false;

	// Remove self from parent
	this.Parent.remWidget(this);

	// Destroy all child objects
	let i;
	let dump = [];

	for (i=0; i<this.Widgets.length; i++) {dump.push(this.Widgets[i]);}
	for (i=0; i<this.Images.length;  i++) {dump.push(this.Images[i]);}
	for (i=0; i<this.Buttons.length; i++) {dump.push(this.Buttons[i]);}
	for (i=0; i<this.Texts.length;   i++) {dump.push(this.Texts[i]);}
	//
	this.Widgets = [];
	this.Images  = [];
	this.Buttons = [];
	this.Texts   = [];
	//
	for (i=0; i<dump.length; i++) {dump[i].destroy();}

	// Root
	this.Root.destroy();
	this.Root   = null;
	this.Parent = null;

};


//> UIImage constructor
function UIImage (parent, texture, x, y, scale, pivotx, pivoty, anchorx, anchory) {

	this.alive  = true;
	//
	this.Parent = parent;              // UIWidget, UIButton
	//
	this.Sprite = new PIXI.Sprite(texture);
	//
	this.Sprite.anchor.set(pivotx, pivoty);
	this.Sprite.scale.set(scale,scale);
	this.AnchorX = anchorx;
	this.AnchorY = anchory;
	//
	this.SpinListener = null;

	// Component Global GUI pos (relative to screen center)
	this.uipos = {x:0,y:0};

	// Reset anchored position
	this.setAnchoredPos(x,y);
	
} // UIImage constructor


//> UIImage.setAnchoredPos
UIImage.prototype.setAnchoredPos = function(x, y) {

	if (!this.alive) {return;}
	if (this.Parent == null) {return;}
	//
	if (x !== undefined) {this.x = x;}
	if (y !== undefined) {this.y = y;}
	if (this.Sprite != null) {
		this.Sprite.x = this.x + ((-0.5 + this.AnchorX) * this.Parent.Width)  + this.Parent.CenterOffsetX;
		this.Sprite.y = this.y + ((-0.5 + this.AnchorY) * this.Parent.Height) + this.Parent.CenterOffsetY;
	}

	// Component Global GUI pos (relative to screen center)
	this.uipos.x = this.Parent.uipos.x + this.Sprite.x;
	this.uipos.y = this.Parent.uipos.y + this.Sprite.y;

};


//> UIImage.IsPointWithin
UIImage.prototype.IsPointWithin = function(uiloc) {

	// Alive
	if (!this.alive) {return false;}

	// Bounds
	let x1 = this.uipos.x + (-this.Sprite.anchor.x      * this.Sprite.width);
	let x2 = this.uipos.x + ((1 - this.Sprite.anchor.x) * this.Sprite.width);
	let y1 = this.uipos.y + (-this.Sprite.anchor.y      * this.Sprite.height);
	let y2 = this.uipos.y + ((1 - this.Sprite.anchor.y) * this.Sprite.height);
	//
	if (uiloc.x < x1) {return false;}
	if (uiloc.x > x2) {return false;}
	if (uiloc.y < y1) {return false;}
	if (uiloc.y > y2) {return false;}
	//
	return true;

};


//> UIImage.spin
//: speed : deg / sec
//: fps   : how many updates per seconds
UIImage.prototype.spin = function(speed) {

	if (!this.alive) {return;}
	this.SpinSpeed    = speed;
	this.SpinListener = GAME.Clock.addListener(this, this.spinSome);
	
};


//> UIImage.spinSome [Internal]
UIImage.prototype.spinSome = function(deltatime) {

	if (!this.alive) {return;}
	this.Sprite.rotation += this.SpinSpeed * deltatime;
	
};


//> UIImage.stopSpin
UIImage.prototype.stopSpin = function() {

	if (!this.alive) {return;}
	this.SpinListener.Active = false;
	
};


// UIImage.Flash
UIImage.prototype.Flash = function(delay1, delay2) {

	if (!this.alive) {return;}
	this.FlashDelay1 = delay1;
	this.FlashDelay2 = delay2;
	GAME.Clock.evt(delay1, this, this.FlashSome);

};


// UIImage.FlashSome
UIImage.prototype.FlashSome = function() {

	// Alive?
	if (!this.alive)         {return;}
	if (this.Sprite == null) {return;}

	// Toggle
	this.Sprite.visible = !this.Sprite.visible;
	if (this.Sprite.visible) {
		GAME.Clock.evt(this.FlashDelay1, this, this.FlashSome);
	} else {
		GAME.Clock.evt(this.FlashDelay2, this, this.FlashSome);
	}

};


//> UIImage.translateTo
UIImage.prototype.translateTo = function(x, y, delay) {

	if (!this.alive) {return;}
	this.SlideFrom   = {x:this.x, y:this.y};
	this.SlideDelta  = {x:x-this.x, y:y-this.y};
	this.SlideMotion = GAME.Easing.motion(easing_linear, this, this.translateSome, 0, 1, delay);

};


//> UIImage.translate
UIImage.prototype.translate = function(dx, dy, delay) {

	if (!this.alive) {return;}
	this.SlideFrom   = {x:this.x, y:this.y};
	this.SlideDelta  = {x:dx, y:dy};
	this.SlideMotion = GAME.Easing.motion(easing_linear, this, this.translateSome, 0, 1, delay);

};


//> UIImage.translateSome
UIImage.prototype.translateSome = function(val, done) {

	if (!this.alive) {return;}
	this.x = this.SlideFrom.x + (this.SlideDelta.x * val);
	this.y = this.SlideFrom.y + (this.SlideDelta.y * val);
	this.setAnchoredPos();

};


//> UIImage.alphaMotion
UIImage.prototype.alphaMotion = function(alpha1, alpha2, delay) {

	if (!this.alive) {return;}
	GAME.Easing.motion(easing_linear, this, this.alphaMotionSome, alpha1, alpha2, delay);
	
};


//> UIImage.alphaMotionSome
UIImage.prototype.alphaMotionSome = function(alpha, done) {

	if (!this.alive) {return;}
	if (this.Sprite != null) {
		this.Sprite.alpha = alpha;
	}
	
};


//> UIImage.SetTexture
UIImage.prototype.SetTexture = function(tex) {

	if (this.Sprite != null) {
		this.Sprite.texture = tex;
	}

};


//> UIImage.SetVisible
UIImage.prototype.SetVisible = function(visible) {

	if (this.Sprite != null) {
		this.Sprite.visible = visible;
	}

};


//> UIImage.destroy
UIImage.prototype.destroy = function() {

	if (!this.alive) {return;}
	this.alive = false;
	//
	if (this.SpinListener != null) {this.SpinListener.Active = false;}
	this.Parent.remImage(this);
	//
	if (this.Sprite != null) {this.Sprite.destroy();}
	this.Sprite = null;
	
};


//> UIText constructor
function UIText (parent, text, style, x, y, pivotx, pivoty, anchorx, anchory) {

	this.alive = true;
	//
	if (x       === undefined) {x       = 0;}
	if (y       === undefined) {y       = 0;}
	if (pivotx  === undefined) {pivotx  = 0.5;}
	if (pivoty  === undefined) {pivoty  = 0.5;}
	if (anchorx === undefined) {anchorx = 0.5;}
	if (anchory === undefined) {anchory = 0.5;}
	//
	this.Parent = parent;
	//
	this.Field = new PIXI.Text(text, style);
	this.field = this.Field;
	//
	this.Field.anchor.set(pivotx, pivoty);
	//
	this.AnchorX = anchorx;
	this.AnchorY = anchory;
	//
	this.X = x;
	this.Y = y;
	this.setAnchoredPos();
	
} // UIText Constructor


//> UIText.SetStyle
UIText.prototype.SetStyle = function(style) {

	if (!this.alive) {return;}
	this.Field.style = style;

};


//> UIText.setAnchoredPos
UIText.prototype.setAnchoredPos = function(x, y) {

	if (!this.alive) {return;}
	if (this.Parent == null) {return;}
	if (x !== undefined) {this.X = x;}
	if (y !== undefined) {this.Y = y;}
	if (this.Field != null) {
		this.Field.x = this.X + ((-0.5 + this.AnchorX) * this.Parent.Width)  + this.Parent.CenterOffsetX;
		this.Field.y = this.Y + ((-0.5 + this.AnchorY) * this.Parent.Height) + this.Parent.CenterOffsetY;
	}
	
};


//> UIText.resetScale
UIText.prototype.resetScale = function() {
	

	
};


//> UIText.translateTo
UIText.prototype.translateTo = function(x, y, delay) {

	if (!this.alive) {return;}
	this.SlideFrom   = {x:this.X, y:this.Y};
	this.SlideDelta  = {x:x-this.X, y:y-this.Y};
	this.SlideMotion = GAME.Easing.motion(easing_linear, this, this.translateSome, 0, 1, delay);
	
};


//> UIText.translate
UIText.prototype.translate = function(dx, dy, delay) {

	if (!this.alive) {return;}
	this.SlideFrom   = {x:this.X, y:this.Y};
	this.SlideDelta  = {x:dx, y:dy};
	this.SlideMotion = GAME.Easing.motion(easing_linear, this, this.translateSome, 0, 1, delay);
	
};


//> UIText.translateSome
UIText.prototype.translateSome = function(val, done) {

	if (!this.alive) {return;}
	this.X = this.SlideFrom.x + (this.SlideDelta.x * val);
	this.Y = this.SlideFrom.y + (this.SlideDelta.y * val);
	this.setAnchoredPos();
	
};


//> UIText.alphaMotion
UIText.prototype.alphaMotion = function(alpha1, alpha2, delay) {

	if (!this.alive) {return;}
	GAME.Easing.motion(easing_linear, this, this.alphaMotionSome, alpha1, alpha2, delay);
	
};


//> UIText.alphaMotionSome
UIText.prototype.alphaMotionSome = function(alpha, done) {
	
	if (this.Field != null) {
		this.Field.alpha = alpha;
	}
	
};


//> UIText.SetVisible
UIText.prototype.SetVisible = function(visible) {

	if (!this.alive) {return;}
	this.Field.visible = visible;

};


//> UIText.SetText
UIText.prototype.SetText = function(txt) {

	if (!this.alive) {return;}
	if (this.Field != null) {this.Field.text = txt;}
	
};


//> UIText.destroy
UIText.prototype.destroy = function() {

	if (!this.alive) {return;}
	this.alive = false;
	if (this.Parent != null) {this.Parent.remText(this);}
	this.Parent = null;
	if (this.Field != null) {this.Field.destroy();}
	this.Field = null;
	
};


//> UIButton constructor
function UIButton (parent, context, handler, tex_out, tex_over, tex_down, x, y, scale, pivotx, pivoty, anchorx, anchory) {

	// Status
	this.alive  = true;
	this.active = true;

	if (x       === undefined) {x       = 0;}
	if (y       === undefined) {y       = 0;}
	if (scale   === undefined) {scale   = 1;}
	if (pivotx  === undefined) {pivotx  = 0.5;}
	if (pivoty  === undefined) {pivoty  = 0.5;}
	if (anchorx === undefined) {anchorx = 0.5;}
	if (anchory === undefined) {anchory = 0.5;}
	//
	this.Parent = parent;         // UIWidget
	//
	this.Context = context;
	this.Handler = handler;
	//
	this.HandlerData = null;
	//
	this.TexOut  = tex_out;
	this.TexOver = tex_over;
	this.TexDown = tex_down;
	//
	this.Sprite = new PIXI.Sprite(tex_out);
	//
	this.Sprite.anchor.set(pivotx, pivoty);
	this.Sprite.scale.set(scale, scale);
	//
	this.Width  = this.Sprite.width;
	this.Height = this.Sprite.height;
	//
	this.PivotX  = pivotx;
	this.PivotY  = pivoty;
	//
	this.AnchorX = anchorx;
	this.AnchorY = anchory;
	//
	this.X = x;
	this.Y = y;
	this.setAnchoredPos();
	//
	this.CenterOffsetX = (0.5 - pivotx) * this.Width;
	this.CenterOffsetY = (0.5 - pivoty) * this.Height;
	
	// Child components
	this.Images = [];
	this.Texts  = [];

	// Component Global GUI pos (relative to screen center)
	this.uipos = {x:0,y:0};

	// Status
	this.Over = false;
	this.Down = false;
	this.Move = false;
	
} // Constructor


//> UIButton.SetTextures
UIButton.prototype.SetTextures = function(tex_out, tex_over, tex_down) {

	if (!this.alive) {return;}
	//
	this.Sprite.texture = tex_out;
	//
	this.TexOut  = tex_out;
	this.TexOver = tex_over;
	this.TexDown = tex_down;

}; // SetTextures


//> UIButton.onInputDown
UIButton.prototype.onInputDown = function(touchindex, x, y) {

	// Button is active
	if (!this.alive)  {return false;}
	if (!this.active) {return false;}

	// Mobile (no prior move event on mobile)
	let hit = false;
	//if (DEVICE.mobile || !this.Move) {this.onInputMove(touchindex, x, y);}
	this.onInputMove(touchindex, x, y);

	if (this.Over) {
		this.Down = true;
		this.Sprite.texture = this.TexDown;
		hit = true;
	}
	return hit;
	
};


//> UIButton.onInputMove
UIButton.prototype.onInputMove = function(touchindex, x, y) {

	// Button is alive?
	if (!this.alive) {return false;}
	if (!this.active) {return false;}

	// Move has been processed
	this.Move = true;
	
	// Within bounds?
	let hit = false;
	if (x >= this.X0 && x <= this.X1 && y >= this.Y0 && y <= this.Y1) {
		
		this.Over = true;
		if (this.Sprite != null) {
			if (this.Down) {
				this.Sprite.texture = this.TexDown;
			} else {
				this.Sprite.texture = this.TexOver;
			}
		}
		hit = true;
		
	} else {
		
		this.Over = false;
		if (this.Sprite != null) {this.Sprite.texture = this.TexOut;}
		
	}
	return hit;
	
};


//> UIButton.onInputUp
UIButton.prototype.onInputUp = function(touchindex, x, y) {

	// Button is alive?
	if (!this.alive) {return false;}
	if (!this.active) {return false;}

	let hit = x >= this.X0 && x <= this.X1 && y >= this.Y0 && y <= this.Y1;
	if (this.Over && this.Down) {
		
		if (this.active) {
			if (this.Handler != null) {
				this.Handler.call(this.Context, this.HandlerData);
			}
		}
		
	}
	this.Down = false;
	
	// Mobile
	this.Over = false;
	if (this.Sprite != null) {
		this.Sprite.texture = this.TexOut;
	}
	return hit;
	
};


//> UIButton.setAnchoredPos
UIButton.prototype.setAnchoredPos = function(x, y) {

	if (!this.alive)         {return;}
	if (this.Parent == null) {return;}
	if (this.Sprite == null) {return;}
	if (x !== undefined) {this.X = x;}
	if (y !== undefined) {this.Y = y;}
	this.Sprite.x = this.X + ((-0.5 + this.AnchorX) * this.Parent.Width)  + this.Parent.CenterOffsetX;
	this.Sprite.y = this.Y + ((-0.5 + this.AnchorY) * this.Parent.Height) + this.Parent.CenterOffsetY;
	
	// Bounds for interaction
	this.X0 = this.Sprite.x - (this.PivotX * this.Width);
	this.X1 = this.Sprite.x + ((1-this.PivotX) * this.Width);
	this.Y0 = this.Sprite.y - (this.PivotY * this.Height);
	this.Y1 = this.Sprite.y + ((1-this.PivotY) * this.Height);

};


//> UIButton.SetScale
UIButton.prototype.SetScale = function(scalex, scaley) {

	// Alive?
	if (!this.alive) {return;}

	this.Sprite.scale.set(scalex, scaley);
	this.Width  = this.Sprite.width;
	this.Height = this.Sprite.height;
	this.CenterOffsetX = (0.5 - this.PivotX) * this.Width;
	this.CenterOffsetY = (0.5 - this.PivotY) * this.Height;

	// Bounds for interaction
	this.X0 = this.Sprite.x - (this.PivotX * this.Width);
	this.X1 = this.Sprite.x + ((1-this.PivotX) * this.Width);
	this.Y0 = this.Sprite.y - (this.PivotY * this.Height);
	this.Y1 = this.Sprite.y + ((1-this.PivotY) * this.Height);

};


//> UIButton.SetAlpha
UIButton.prototype.SetAlpha = function(alpha) {

	if (!this.alive) {return;}
	this.Sprite.alpha = alpha;

};


//> UIButton.TranslateTo
UIButton.prototype.TranslateTo = function(x, y, delay) {

	if (!this.alive) {return;}
	this.SlideFrom   = {x:this.X, y:this.Y};
	this.SlideDelta  = {x:x-this.X, y:y-this.Y};
	this.SlideMotion = GAME.Easing.motion(easing_linear, this, this.translateSome, 0, 1, delay);
	
};


//> UIButton.translate
UIButton.prototype.translate = function(dx, dy, delay) {

	if (!this.alive) {return;}
	this.SlideFrom   = {x:this.X, y:this.Y};
	this.SlideDelta  = {x:dx, y:dy};
	this.SlideMotion = GAME.Easing.motion(easing_linear, this, this.translateSome, 0, 1, delay);
	
};


//> UIButton.translateSome
UIButton.prototype.translateSome = function(val, done) {

	if (!this.alive) {return;}
	this.X = this.SlideFrom.x + (this.SlideDelta.x * val);
	this.Y = this.SlideFrom.y + (this.SlideDelta.y * val);
	this.setAnchoredPos();
	
};


//> UIButton.createText
UIButton.prototype.createText = function(text, style, x, y, pivotx, pivoty, anchorx, anchory) {

	if (x       === undefined) {x       = 0;}
	if (y       === undefined) {y       = 0;}
	if (pivotx  === undefined) {pivotx  = 0.5;}
	if (pivoty  === undefined) {pivoty  = 0.5;}
	if (anchorx === undefined) {anchorx = 0.5;}
	if (anchory === undefined) {anchory = 0.5;}
	//
	let txt = new UIText(this, text, style, x, y, pivotx, pivoty, anchorx, anchory);
	this.Texts.push(txt);
	this.Sprite.addChild(txt.Field);
	//
	return txt;
	
};


//> UIButton.remText
UIButton.prototype.remText = function(txt) {

	if (!this.alive) {return;}
	let i = this.Texts.indexOf(txt);
	if (i >= 0) {this.Texts.splice(i,1);}
	
};


//> UIButton.createImage
UIButton.prototype.createImage = function(texture, x, y, scale, pivotx, pivoty, anchorx, anchory) {

	if (x       === undefined) {x       = 0;}
	if (y       === undefined) {y       = 0;}
	if (scale   === undefined) {scale   = 1;}
	if (pivotx  === undefined) {pivotx  = 0.5;}
	if (pivoty  === undefined) {pivoty  = 0.5;}
	if (anchorx === undefined) {anchorx = 0.5;}
	if (anchory === undefined) {anchory = 0.5;}
	//
	let img = new UIImage(this, texture, x, y, scale, pivotx, pivoty, anchorx, anchory);
	this.Images.push(img);
	this.Sprite.addChild(img.Sprite);
	//
	return img;
	
};


//> UIButton.remImage
UIButton.prototype.remImage = function(img) {

	if (!this.alive) {return;}
	let i = this.Images.indexOf(img);
	if (i >= 0) {this.Images.splice(i,1);}
	
};


//> UIButton.SetVisible
UIButton.prototype.SetVisible = function(visible) {

	if (this.Sprite != null) {
		this.active = visible;
		this.Sprite.visible = visible;
	}
	
};


//> UIButton.destroy
UIButton.prototype.destroy = function() {

	if (!this.alive) {return;}
	this.alive = false;
	//
	let i;
	let dump = [];
	//
	for (i=0; i<this.Images.length; i++) {dump.push(this.Images[i]);}
	for (i=0; i<this.Texts.length;  i++) {dump.push(this.Texts[i]);}
	//
	this.Images = [];
	this.Texts  = [];
	//
	for (i=0; i<dump.length; i++) {dump[i].destroy();}
	//
	if (this.Parent != null) {this.Parent.remButton(this);}
	if (this.Sprite != null) {this.Sprite.destroy();}
	this.Sprite = null;
	this.Parent = null;
	//
	this.active = false;

};