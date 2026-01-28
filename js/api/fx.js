//> LibFX constructor (Global FX)
function LibFX () {

    // Textures
    this.Tex = {};

    // Active FX
    this.Active = [];

    // pixi-particles
    this.MegaExp     = new FXMegaExp();
    this.FairyPath   = new FXFairyPath();
    this.FairySpiral = new FXFairySpiral();
    this.LevelUp     = null;

    // Clean-up
    this.CleanUpIn = 5;

} // LibFX constructor


//> LibFX.OnAssetsLoaded
//: fx1 spritesheet
LibFX.prototype.OnAssetsLoaded = function(pixifx) {

    // FX1
    this.Tex.Dust = pixifx.textures['particles/dust'];

}; // LibFX.OnAssetsLoaded


//> LibFX.Pulse
LibFX.prototype.Pulse = function(deltatime) {

    // Active FX
    let c = this.Active.length;
    for (let i=0; i<c; i++) { this.Active[i].Pulse(deltatime); }

    // Clean up
    this.CleanUpIn -= deltatime;
    if (this.CleanUpIn < 0) { this.CleanUp(); this.CleanUpIn = 5; }

}; // LibFX.Pulse


//> LibFX.CleanUp
LibFX.prototype.CleanUp = function() {

    // Active FX
    let active = [];
    let c = this.Active.length;
    for (let i=0; i<c; i++) {
        let fx = this.Active[i];
        if (fx.Active) { active.push(fx); }
    }
    this.Active = active;

}; // LibFX.CleanUp


//> LibFX.AddFX
LibFX.prototype.AddFX = function(fx) {

    this.Active.push(fx);

}; // LibFX.AddFX


//> FXMegaExp constructor
function FXMegaExp () {

    // GameFX instance interface
    this.Active = true;

    // Particle system configuration
    this.Config = {
        "alpha": {"start": 0.8, "end": 0.7},
        "scale": {"start": 1.5, "end": 0.6, "minimumScaleMultiplier": 1},
        "color": {"start": "#e3f9ff", "end": "#0ec8f8"},
        "speed": {"start": 200, "end": 200, "minimumSpeedMultiplier": 1},
        "acceleration": {"x": 0, "y": 0},
        "maxSpeed": 0,
        "startRotation": {"min": 0, "max": 0},
        "noRotation": false,
        "rotationSpeed": {"min": 0, "max": 0},
        "lifetime": {"min": 0.4, "max": 0.4},
        "blendMode": "normal",
        "frequency": 0.2,
        "emitterLifetime": 0.41,
        "maxParticles": 50,
        "pos": {"x": 0, "y": 0},
        "addAtBack": false,
        "spawnType": "burst",
        "particlesPerWave": 8,
        "particleSpacing": 45,
        "angleStart": 0
    };

    // Setup
    this.x0 = 0;
    this.y0 = 0;

} // FXMegaExp constructor


//> FXMegaExp.Create
FXMegaExp.prototype.Create = function(container, options) {

    let fx = new FXMegaExp();
    fx.CreateEmitters(container, options);
    FX.AddFX(fx);
    return fx;

};


//> FXMegaExp.CreateEmitters
FXMegaExp.prototype.CreateEmitters = function(container, options) {

    // Setup
    if (options.hasOwnProperty('x0')) { this.x0 = options.x0; }
    if (options.hasOwnProperty('y0')) { this.y0 = options.y0; }

    // Parent container
    this.Container = container;

    // Leading emitter
    this.Emitter = new PIXI.particles.Emitter(container, FX.Tex.Dust, this.Config);
    this.Emitter.updateSpawnPos(this.x0,this.y0);
    this.Emitter.emit = true;

};


//> FXMegaExp.Pulse
FXMegaExp.prototype.Pulse = function(deltatime) {

    // Active?
    if (!this.Active) {return;}

    // Update emitter
    this.Emitter.update(deltatime);

}; // Pulse


//> FXFairyPath constructor
function FXFairyPath () {

    // GameFX instance interface
    this.Active = true;

    this.End = false;

    // Particle system configuration
    this.Config = {
        "alpha": {"start":1, "end":0},
        "scale": {"start":0.2, "end":0.02, "minimumScaleMultiplier":1},
        "color": {"start": "#82eafa", "end": "#0ec8f8"},
        "speed": {"start": 100, "end": 50, "minimumSpeedMultiplier":1},
        "acceleration": {"x": 0, "y": 0},
        "maxSpeed": 0,
        "startRotation": {"min": 0, "max": 360},
        "noRotation": false,
        "rotationSpeed": {"min": 0,"max": 0},
        "lifetime": {"min": 0.3, "max": 0.9},
        "blendMode": "normal",
        "frequency": 0.005,
        "emitterLifetime": -1,
        "maxParticles": 80,
        "pos": {"x": 0, "y": 0},
        "addAtBack": false,
        "spawnType": "circle",
        "spawnCircle": {"x": 0, "y": 0, "r": 10 }
    };

} // FXFairyPath constructor


//> FXFairyPath.Create
//: path
//: trail
//
FXFairyPath.prototype.Create = function(container, path, trail) {

    let fx = new FXFairyPath();
    fx.CreateEmitters(container, path, trail);
    FX.AddFX(fx);
    return fx;

};


//> FXFairyPath.CreateEmitters
FXFairyPath.prototype.CreateEmitters = function(container, path, trail) {

    this.Container = container;
    this.Path      = path;

    // Trail
    if (trail == null) { trail = {size:0, offset:0} }
    this.Trail = trail;

    // Leading emitter
    let emitter   = new PIXI.particles.Emitter(container, FX.Tex.Dust, this.Config);
    emitter.emit  = true;
    this.Emitters = [emitter];

    // Trail emitters
    for (let i=0; i<trail.size; i++) {

        emitter = new PIXI.particles.Emitter(container, FX.Tex.Dust, this.Config);
        emitter.emit = true;
        this.Emitters.push(emitter);

    }

}; // CreateEmitters


//> FXFairyPath.Pulse
FXFairyPath.prototype.Pulse = function(deltatime) {

    // Active?
    if (!this.Active) {return;}

    // Leading emitter
    let emitter = this.Emitters[0];

    // Path movement
    if (!this.End) {
        let pos = this.Path.Move(deltatime);

        emitter.updateSpawnPos(pos.x,pos.y);

        // End?
        this.End = pos.end;
        if (this.End) {
            for (let i=0; i<this.Emitters.length; i++) {
                this.Emitters[i].emit = false;
            }
            GAME.Clock.evt(4, this, this.destroy);
        }

    }
    emitter.update(deltatime);

    // Trail emitters
    let c = this.Emitters.length;
    for (let i=1; i<c; i++) {

        let emitter = this.Emitters[i];
        let tpos    = this.Path.TrailOffset(i * this.Trail.offset);
        emitter.updateSpawnPos(tpos.x,tpos.y);
        emitter.update(deltatime);

    }

}; // Pulse


//> FXFairyPath.destroy
FXFairyPath.prototype.destroy = function() {

    // Status
    if (!this.Active) {return;}
    this.Active = false;

    // Destroy emitter
    for (let i=0; i<this.Emitters.length; i++) {
        this.Emitters[i].emit = false;
    }

}; // destroy


//> FXPath constructor
function FXPath (options) {

    // Nodes in path
    this.nodes = [];

    // Speed
    this.speed = 0;

    // Origin position
    this.x0 = 0;
    this.y0 = 0;

    // Trail
    this.trail       = {};
    this.trail.size  = 0;   // Number of trailing nodes
    this.trail.delta = 0;   // Offset distance between trailing nodes

    // Setup
    this.loop   = true;
    this.bounce = false;    // Bounce when last node is reached

    // Parse options
    if (options != null) {
        if (options.hasOwnProperty('nodes'))  { this.nodes  = options.nodes;  }
        if (options.hasOwnProperty('speed'))  { this.speed  = options.speed;  }
        if (options.hasOwnProperty('loop'))   { this.loop   = options.loop;   }
        if (options.hasOwnProperty('bounce')) { this.bounce = options.bounce; }
        if (options.hasOwnProperty('x0'))     { this.x0     = options.x0; }
        if (options.hasOwnProperty('y0'))     { this.y0     = options.y0; }
    }

    // Movement
    this.nodeindex = 0;
    this.distance  = 0;   // current distance within current node
    this.nextnode  = 1;
    this.dir       = 1;   // +1 or -1

    // Compile nodes
    let cnode;
    let nnode;
    let pnode;
    let dx;
    let dy;
    let d;
    //
    let c = this.nodes.length;
    for (let i=0; i<c; i++) {

        // Current,next,previous nodes
        cnode = this.nodes[i];
        nnode = i < c-1 ? this.nodes[i+1] : this.nodes[0];
        pnode = i >   0 ? this.nodes[i-1] : this.nodes[c-1];

        // Next node
        dx = nnode.x - cnode.x;
        dy = nnode.y - cnode.y;
        d  = Math.sqrt((dx*dx) + (dy*dy));
        cnode.next = {dx:dx, dy:dy, d:d};

        // Previous node
        dx = pnode.x - cnode.x;
        dy = pnode.y - cnode.y;
        d  = Math.sqrt((dx*dx) + (dy*dy));
        cnode.prev = {dx:dx, dy:dy, d:d};

    }

} // FXPath constructor


//> FXPath.Move
//: Move along path given deltatime
//==> return resulting position {x,y}
FXPath.prototype.Move = function(deltatime) {

    // Resulting position
    let res = {x:this.x0, y:this.y0, end:false};

    // Current/next node
    let cnode = this.nodes[this.nodeindex];
    let nnode = this.nodes[this.nextnode];

    // Distance to move in this step
    let dstep = this.speed * deltatime;
    let moved = this.distance + dstep;

    // Direction (+1/-1)
    if (this.dir === 1) {

        // Looping?
        if (this.loop) {

            // Next node?
            while (moved > cnode.next.d) {
                moved -= cnode.next.d;
                this.nodeindex = this.nodeindex < this.nodes.length - 1 ? this.nodeindex + 1 : 0;
                this.nextnode  = this.nodeindex < this.nodes.length - 1 ? this.nodeindex + 1 : 0;
                cnode = this.nodes[this.nodeindex];
                nnode = this.nodes[this.nextnode];
            }
            this.distance = moved;



        } else {

            // Next node?
            while (moved > cnode.next.d) {
                moved -= cnode.next.d;
                this.nodeindex = this.nodeindex < this.nodes.length - 1 ? this.nodeindex + 1 : 0;
                this.nextnode  = this.nodeindex < this.nodes.length - 1 ? this.nodeindex + 1 : 0;
                cnode = this.nodes[this.nodeindex];
                nnode = this.nodes[this.nextnode];
            }
            this.distance = moved;

            // End is reached?
            if (this.nextnode === 0) {
                res.end = true;
            }

        }

        // Ratio
        let r = moved / cnode.next.d;
        res.x = this.x0 + cnode.x + (cnode.next.dx * r);
        res.y = this.y0 + cnode.y + (cnode.next.dy * r);

    } else {



    }

    // Return resulting position
    return res;

}; // Move


//> FXPath.TrailOffset
FXPath.prototype.TrailOffset = function(offset) {

    // Resulting position
    let res = {x:this.x0, y:this.y0};

    // Current node
    let cnode = this.nodes[this.nodeindex];

    // Direction (+1/-1)
    if (this.dir === 1) {

        let moved = this.distance - offset;
        while (moved < 0) {
            cnode  = this.nodeindex > 0 ? this.nodes[this.nodeindex-1] : this.nodes[this.nodes.length-1];
            moved += cnode.next.d;
        }

        // Ratio
        let r = moved / cnode.next.d;
        res.x = this.x0 + cnode.x + (cnode.next.dx * r);
        res.y = this.y0 + cnode.y + (cnode.next.dy * r);
        return res;

    } else {

        let moved = this.distance + offset;

    }

}; // TrailOffset


//> FXFairySpiral constructor
function FXFairySpiral () {

    // GameFX instance interface
    this.Active  = true;
    this.Elapsed = false;

    // Setup
    this.x0       = 0;
    this.y0       = 0;
    this.radius1  = 50;
    this.radius2  = 40;
    this.elliptic = 0.5;  // height/width ratio
    this.rspeed   = 100;  // Radial speed
    this.vspeed   = 20;   // Vertical speed
    this.lifetime = 4;    // Total effect time        // emitter.emit = false to stop new particles

    // Progress
    this.h    = 0;      // current height
    this.a    = 0;      // current angle in radians
    this.r    = 0;      // current radius
    this.dr   = 0;      // radius offset
    this.time = 0;      // current time

    this.Emitter = null;

    // Particle system configuration
    this.Config = {
        "alpha": {"start":1, "end":0},
        "scale": {"start":0.1, "end":0.01, "minimumScaleMultiplier":1},
        "color": {"start": "#e4f9ff", "end": "#3fcbff"},
        "speed": {"start": 100, "end": 50, "minimumSpeedMultiplier":1},
        "acceleration": {"x": 0, "y": 0},
        "maxSpeed": 0,
        "startRotation": {"min": 0, "max": 360},
        "noRotation": false,
        "rotationSpeed": {"min": 0,"max": 0},
        "lifetime": {"min": 0.2, "max": 0.6},
        "blendMode": "normal",
        "frequency": 0.001,
        "emitterLifetime": -1,
        "maxParticles": 250,
        "pos": {"x": 0, "y": 0},
        "addAtBack": false,
        "spawnType": "circle",
        "spawnCircle": {"x": 0, "y": 0, "r": 10 }
    };

} // FXFairySpiral constructor


//> FXFairySpiral.Create
//: path
//: trail
//
FXFairySpiral.prototype.Create = function(container, options) {

    let fx = new FXFairySpiral();
    fx.CreateEmitters(container, options);
    FX.AddFX(fx);
    return fx;

};


//> FXFairySpiral.CreateEmitters
FXFairySpiral.prototype.CreateEmitters = function(container, options) {

    // Setup
    if (options.hasOwnProperty('x0'))       { this.x0       = options.x0;       }
    if (options.hasOwnProperty('y0'))       { this.y0       = options.y0;       }
    if (options.hasOwnProperty('radius1'))  { this.radius1  = options.radius1;  }
    if (options.hasOwnProperty('radius2'))  { this.radius2  = options.radius2;  }
    if (options.hasOwnProperty('elliptic')) { this.elliptic = options.elliptic; }
    if (options.hasOwnProperty('rspeed'))   { this.rspeed   = options.rspeed;   }
    if (options.hasOwnProperty('vspeed'))   { this.vspeed   = options.vspeed;   }
    if (options.hasOwnProperty('lifetime')) { this.lifetime = options.lifetime; }

    // Progress
    this.r  = this.radius1;
    this.dr = this.radius2 - this.radius1;

    // Parent container
    this.Container = container;

    // Leading emitter
    this.Emitter = new PIXI.particles.Emitter(container, FX.Tex.Dust, this.Config);
    this.Emitter.emit = true;

}; // CreateEmitters


//> FXFairySpiral.Pulse
FXFairySpiral.prototype.Pulse = function(deltatime) {

    // Active?
    if (!this.Active) {return;}
    if (this.Elapsed) {
        this.Emitter.update(deltatime);
        return;
    }

    // Current radius
    this.r = this.radius1 + ((this.time / this.lifetime) * this.dr);

    // Radial speed
    this.a -= this.rspeed * deltatime;
    if (this.a < 7) {this.a += Math.PI * 2;}

    // Vertical speed
    this.h += this.vspeed * deltatime;

    // Emitter position
    let pos = {x:this.x0, y:this.y0 - this.h};
    pos.x += Math.cos(this.a) * this.r;
    pos.y -= Math.sin(this.a) * this.r * this.elliptic;

    // Leading emitter
    this.Emitter.updateSpawnPos(pos.x,pos.y);
    this.Emitter.update(deltatime);

    // Time
    this.time += deltatime;
    if (this.time >= this.lifetime) {
        console.log("lifetime elapsed");
        this.Elapsed = true;
        this.Emitter.emit = false;
        GAME.Clock.evt(4, this, this.destroy);
    }

}; // Pulse


//> FXFairySpiral.destroy
FXFairySpiral.prototype.destroy = function() {

    console.log("FXFairySpiral.destroy");
    this.Active = false;
    this.Emitter.destroy();
    this.Emitter = null;

};


//> GameParticleFX constructor
function GameParticleFX (container, texture, config) {

    this.Emitter = new PIXI.particles.Emitter(container, texture, config);
    this.Emitter.emit = true;

} // GameParticleFX constructor


//> GameParticleFX.Pulse
GameParticleFX.prototype.Pulse = function(deltatime) {

    if (this.Emitter != null) { this.Emitter.update(deltatime); }

};


//> GameParticleFX.Destroy
GameParticleFX.prototype.Destroy = function() {



};


//> GameFX constructor
function GameFX (textures, speed, px, py, layer, zindex, scale, loop) {

    this.Anim = new PIXI.AnimatedSprite(textures);
    this.Anim.x = px;
    this.Anim.y = py;
    this.Anim.scale.set(scale,scale);
    this.Anim.animationSpeed = speed;
    this.Anim.play();
    this.Anim.loop = loop;
    this.Anim.zIndex = zindex;
    layer.addChild(this.Anim);

    // Completion ==> destroy
    if (!loop) {
        this.Anim.onComplete = () => {
            this.Anim.destroy();
        };
    }

} // GameFX constructor


//> GameFX.Destroy
GameFX.prototype.Destroy = function() {

    if (this.Anim != null) {
        this.Anim.destroy();
        this.Anim = null;
    }

};