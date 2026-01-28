//> GameAudio constructor
function GameAudio () {

    // Active status
    this.Active = true;

    // Clip library
    this.All = [];

    // Status
    this.Data  = new GameLocalData();
    this.Music = this.Data.get("api-audio-music", "y") === "y";
    this.Sound = this.Data.get("api-audio-sound", "y") === "y";

    // Channels
    this.Channels       = {};
    this.Channels.Music = new GameAudioChannel("music");
    this.Channels.Sound = new GameAudioChannel("sound");
    this.EnableMusic(this.Music);
    this.EnableSound(this.Sound);

    // Ambient loop
    this.Ambient = null;

    // Battle music playlist
    this.Battle = new GameAudioPlaylist(this.Channels.Music);

    // Status
    this.Initialized = false;

}


//> GameAudio.Init
GameAudio.prototype.Init = function() {

    console.log("[!] Audio initialization");

    // Status
    this.Initialized = true;

    // Ambient loop
    this.Ambient = this.LoadClip(this.Channels.Music, "fluteloop", 0.4);
    this.Ambient.AutoPlay = true;
    this.Ambient.Looping  = true;

    // Battle music (Channels.Music)
    this.Battle.AddClip("medievaladventure",0.4);
    this.Battle.AddClip("medievalcampfire", 0.4);
    this.Battle.AddClip("celticballad2",    0.4);
    this.Battle.AddClip("harpandflute",     0.4);

    // Stingers
    this.Fanfare   = this.LoadClip(this.Channels.Sound,"fanfare",  0.5);
    this.Reward    = this.LoadClip(this.Channels.Sound,"reward",   0.5);
    this.Promotion = this.LoadClip(this.Channels.Sound,"promotion",0.5);
    this.Demotion  = this.LoadClip(this.Channels.Sound,"demotion", 0.5);

    // Sounds
    this.Button = this.LoadClip(this.Channels.Sound,"menubutton", 0.3);
    this.Swoosh = this.LoadClip(this.Channels.Sound,"swoosh",     0.8);
    this.Point  = this.LoadClip(this.Channels.Sound,"point",      0.8);

    // Level-Up
    this.LevelUp = new GameAudioCollection(this.Channels.Sound, 1);
    this.LevelUp.AddClip("sparklybonus2", 0.8);

}; // GameAudio.Init


//> GameAudio.LoadClip
GameAudio.prototype.LoadClip = function(channel, id, volume) {

    let clip = new GameAudioClip(channel, id, volume);
    this.All.push(clip);
    return clip;

};


//> GameAudio.Find
GameAudio.prototype.Find = function(id) {

    for (let i=0; i<this.All.length; i++) {
        if (this.All[i].id === id) {
            return this.All[i];
        }
    }
    return null;

};


//> GameAudio.Play
GameAudio.prototype.Play = function(id) {

    if (id === "") {return;}
    let clip = this.Find(id);
    if (clip != null) {
        clip.Play();
    }

};


//> GameAudio.EnableMusic
GameAudio.prototype.EnableMusic = function(enable) {

    this.Music = enable;
    if (this.Music) {this.Data.set("api-audio-music", "y");}
    else            {this.Data.set("api-audio-music", "n");}
    this.Channels.Music.Mute(!this.Music);

};


//> GameAudio.EnableSound
GameAudio.prototype.EnableSound = function(enable) {

    this.Sound = enable;
    if (this.Sound) {this.Data.set("api-audio-sound", "y");}
    else            {this.Data.set("api-audio-sound", "n");}
    this.Channels.Sound.Mute(!this.Sound);

};


//> GameAudio.SetActive
GameAudio.prototype.SetActive = function(active) {

    // Active status
    this.Active = active;

    // Initialized?
    if (!this.Initialized) {return;}

    // Global mute
    Howler.mute(!active);

    // Re-activate channels
    if (this.Music) {this.Channels.Music.Mute(false);}
    if (this.Sound) {this.Channels.Sound.Mute(false);}

};


//> GameAudio.PlayAmbient
GameAudio.prototype.PlayAmbient = function() {

    this.Battle.Stop();
    if (this.Ambient != null) {
        this.Ambient.Loop();
    }

};

//> GameAudio.StopAmbient
GameAudio.prototype.StopAmbient = function() {

    if (this.Ambient != null) {
        this.Ambient.Stop();
    }

};


//> GameAudioChannel constructor
function GameAudioChannel (id) {

    // #id
    this.id = id;

    // Clips
    this.Clips = [];

    // Status
    this.Muted = false;

}


//> GameAudioChannel.AddClip
GameAudioChannel.prototype.AddClip = function(clip) {

    this.Clips.push(clip);

};


//> GameAudioChannel.Mute
GameAudioChannel.prototype.Mute = function(mute) {

    this.Muted = mute;
    for (let i=0; i<this.Clips.length; i++) {
        this.Clips[i].Mute(mute);
    }

};


//> GameAudioClip constructor
function GameAudioClip (channel, id, volume) {

    // Channel
    this.Channel = channel;
    this.Channel.AddClip(this);

    // #id
    this.id = id;

    // Status
    this.Loaded  = false;
    this.Error   = false;
    this.Playing = false;
    this.SoundId = 0;

    // Setup
    this.AutoPlay = false;
    this.Looping  = false;
    this.Volume   = volume;

    // Callbacks
    this.Callbacks     = {};
    this.Callbacks.End = null;

    // Source
    let source = [IGQ.CDN + "audio/" + id + ".webm", IGQ.CDN + "audio/" + id + ".mp3"];

    // Howl sound object
    let options = {src:source, autoplay:false, loop:false, volume:volume};
    options.onload      = () => {this.OnLoad();};
    options.onloaderror = () => {this.OnLoadError();};
    options.onunlock    = () => {this.OnUnlock();};
    options.onend       = () => {this.OnEnd();};
    this.HSound = new Howl(options);

}


//> GameAudioClip.OnLoad
GameAudioClip.prototype.OnLoad = function() {

    // Status
    this.Loaded = true;

    // Auto play?
    if (this.AutoPlay) {
        if (this.Looping) {
            this.Loop();
        } else {
            this.Play();
        }
    }

};


//> GameAudioClip.OnLoadError
GameAudioClip.prototype.OnLoadError = function() {

    console.log("[!] GameAudioClip.OnLoadError");
    this.Error = true;

};


//> GameAudioClip.OnUnlock
GameAudioClip.prototype.OnUnlock = function() {



};

//> GameAudioClip.OnEnd
GameAudioClip.prototype.OnEnd = function() {

    if (this.Callbacks.End != null) { this.Callbacks.End.call(); }

};


//> GameAudioClip.Play
GameAudioClip.prototype.Play = function() {

    if (this.Loaded) {
        this.SoundId = this.HSound.play();
        if (this.Channel.Muted || !AUDIO.Active) {
            this.HSound.volume(0);
        } else {
            this.HSound.volume(this.Volume);
        }
        this.Playing = true;
    }

};


//> GameAudioClip.Loop
GameAudioClip.prototype.Loop = function() {

    if (this.Loaded && !this.Playing) {
        this.SoundId = this.HSound.play();
        this.HSound.loop(true,this.SoundId);
        if (this.Channel.Muted || !AUDIO.Active) {
            this.HSound.volume(0);
        } else {
            this.HSound.volume(this.Volume);
        }
        this.Playing = true;
    }

};


//> GameAudioClip.Mute
GameAudioClip.prototype.Mute = function(mute) {

    if (this.HSound != null) {
        this.HSound.mute(mute,this.SoundId);
        if (mute) {
            this.HSound.volume(0, this.SoundId);
        } else {
            this.HSound.volume(this.Volume, this.SoundId);
        }
    }

};


//> GameAudioClip.Stop
GameAudioClip.prototype.Stop = function() {

    if (this.Playing) {
        this.HSound.stop(this.SoundId);
        this.Playing = false;
    }

};


//> GameAudioCollection constructor
function GameAudioCollection (channel, mindelay) {

    this.Channel  = channel;
    this.Clips    = [];
    this.MinDelay = mindelay;
    this.LastTime = 0;

}


//> GameAudioCollection.Play
GameAudioCollection.prototype.AddClip = function(id, volume) {

    let clip = new GameAudioClip(this.Channel, id, volume);
    this.Channel.AddClip(clip);
    this.Clips.push(clip);
    return clip;

};


//> GameAudioCollection.Play
GameAudioCollection.prototype.Play = function() {

    let d = new Date();
    let t = d.getTime();
    if (t > this.LastTime + this.MinDelay) {
        let i = Math.floor(Math.random() * this.Clips.length);
        if (i < this.Clips.length) {
            this.Clips[i].Play();
            this.LastTime = t;
        }
    }

};


//> GameAudioPlaylist constructor
function GameAudioPlaylist (channel) {

    this.Channel = channel;
    this.Clips   = [];      // All clips in playlist
    this.Clip    = null;    // Current clip
    this.Index   = 0;       // Current clip index

}


//> GameAudioPlaylist.AddClip
GameAudioPlaylist.prototype.AddClip = function(id, volume) {

    let clip = new GameAudioClip(this.Channel, id, volume);
    clip.Callbacks.End = new GameCallback(this, this.OnEnd);
    this.Clips.push(clip);
    this.Channel.AddClip(clip);
    return clip;

};


//> GameAudioPlaylist.Play
GameAudioPlaylist.prototype.Play = function() {

    // Current clip
    this.Clip = this.Clips[this.Index];
    this.Clip.Play();

};


//> GameAudioPlaylist.Stop
GameAudioPlaylist.prototype.Stop = function() {

    if (this.Clip != null) {this.Clip.Stop();}
    this.Clip  = null;
    this.Index = 0;

};


//> GameAudioPlaylist.OnEnd
GameAudioPlaylist.prototype.OnEnd = function() {

    this.Index++;
    if (this.Index >= this.Clips.length) {this.Index = 0;}
    this.Play();

};