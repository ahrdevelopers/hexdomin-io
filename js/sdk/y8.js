// Y8 Games (IGQ.Y8)
// Implements IGQProvider
// Implements IGQBridge


//> IGQY8 constructor
function IGQY8 () {

    console.log("[+] IGQ  <==>  Y8 Games SDK");

    // SDK Initialization status
    this.Initialized = false;

    // Provider #id
    this.id = "y8";

    // Current callback
    this.Status   = {completed:false, error:false};
    this.Callback = null;

    // Login status "none", "not_linked", "logged"
    this.Status = "none";
    this.Pid    = "";
    this.Name   = "";

    // Login callback
    this.Callbacks = {};
    this.Callbacks.Login = null;

} // IGQY8


//> IGQY8.Init
IGQY8.prototype.Init = function() {

    window.idAsyncInit = this.OnSdkDownloaded;
    (function(d, s, id){
        var js, fjs = d.getElementsByTagName(s)[0];
        if (d.getElementById(id)) {return;}
        js = d.createElement(s); js.id = id;
        js.src =  document.location.protocol === 'https:' ? "https://cdn.y8.com/api/sdk.js" : "http://cdn.y8.com/api/sdk.js";
        fjs.parentNode.insertBefore(js, fjs);
    }(document, 'script', 'id-jssdk'));

};


//> IGQY8.OnSdkDownloaded
IGQY8.prototype.OnSdkDownloaded = function () {

    ID.Event.subscribe('id.init', IGQ.Y8.OnSdkInitialized);
    ID.init({appId : '5eb2ffa5e694aa6fbda924f1' });

};


//> IGQY8.OnSdkInitialized
IGQY8.prototype.OnSdkInitialized = function() {

    // SDK is initialized
    IGQ.Y8.Initialized = true;
    console.log("[!] Y8 SDK Initialized");

    // Ads provider is ready
    IGQ.ProviderIsReady(IGQ.Y8);

    // Check if the player is logged and game is linked to account
    ID.getLoginStatus(function(data) {

        // Player is logged but not linked ==> authResponse:null, success:false, status:"not_linked"
        if (data.status === 'not_linked') {
            IGQ.Y8.Status = "not_linked";
            console.log("[>] Player is logged but game is not linked");
        }

        // Player is logged and linked ==> authResponse:{details.pid details.nickname}, status:"ok"
        if (data.authResponse != null) {

            // Login details
            IGQ.Y8.Status = "logged";
            IGQ.Y8.Pid    = data.authResponse.details.pid;
            IGQ.Y8.Name   = data.authResponse.details.nickname;
            //
            ACCOUNT.API.name    =  "y8";
            ACCOUNT.API.id      =  IGQ.Y8.Pid;
            ACCOUNT.API.usrname =  IGQ.Y8.Name;
            //
            console.log("[>] #" + IGQ.Y8.Name + " >> " + IGQ.Y8.Pid);

            // API Login
            ACCOUNT.LoginApi("y8", IGQ.Y8.Pid);

        }

    });

};


//> IGQY8.LoginCallback
//1. Load existing account (UINewGame)
//2. Safeguard account (UISettings)
IGQY8.prototype.LoginCallback = function(response) {

    if (response) {
        if (response.authResponse != null) {

            // Login details
            IGQ.Y8.Status = "logged";
            IGQ.Y8.Pid  = response.authResponse.details.pid;
            IGQ.Y8.Name = response.authResponse.details.nickname;
            console.log("[>] #" + IGQ.Y8.Name + " >> " + IGQ.Y8.Pid);

            // Get #unid
            if (ACCOUNT.Data.unid.length === 16) {

                // Safeguard/SetAPI
                ACCOUNT.SetAPI("y8", IGQ.Y8.Pid, IGQ.Y8.Callbacks.Login);

            } else {

                // Load existing account
                ACCOUNT.GetApiUnid("y8", IGQ.Y8.Pid, new GameCallback(IGQ.Y8, IGQ.Y8.OnUnid));

            }

        }
    }

};


//> IGQY8.OnUnid
IGQY8.prototype.OnUnid = function(unid) {

    if (unid.length === 16) {

        // Y8 account is linked to Hex account ==> login
        ACCOUNT.Login(unid, new GameCallback(IGQ.Y8, IGQ.Y8.OnHexLogin, IGQ.Y8.OnHexLoginErr));

    } else {

        // No hex account linked to Y8 account
        this.Callbacks.Login.call(false);

    }

};


//> IGQY8.OnHexLogin
IGQY8.prototype.OnHexLogin = function() {

    this.Callbacks.Login.call(true);

};


//> IGQY8.OnHexLoginErr
IGQY8.prototype.OnHexLoginErr = function() {

    this.Callbacks.Login.call(false);

};


//> IGQY8.Preroll
IGQY8.prototype.Preroll = function(callback) {

    // Ad status
    this.Status.completed = false;
    this.Status.error     = false;

    // Callback
    this.Callback = callback;

    // Interstitial
    ID.gameBreak(function() {
        IGQ.Y8.OnAdCompleted();
    });

};


//> IGQY8.Interstitial
IGQY8.prototype.Interstitial = function(callback) {

    // Ad status
    this.Status.completed = false;
    this.Status.error     = false;

    // Callback
    this.Callback = callback;

    // Interstitial
    ID.gameBreak(function() {
        IGQ.Y8.OnAdCompleted();
    });

};


//> IGQY8.Rewarded
IGQY8.prototype.Rewarded = function(callback) {

    // Ad status
    this.Status.completed = false;
    this.Status.error     = false;

    // Callback
    this.Callback = callback;

    // Interstitial
    ID.gameBreak(function() {
        IGQ.Y8.OnAdCompleted();
    });

};


//> IGQY8.OnAdCompleted
IGQY8.prototype.OnAdCompleted = function() {

    console.log("[>] Y8 ad completed");
    this.Status.completed = true;
    this.Status.error     = false;
    if (this.Callback != null) {
        this.Callback.call(this.Status);
    }

};


//> IGQY8.TryLogin
IGQY8.prototype.TryLogin = function(callback) {

    console.log("IGQY8.TryLogin");

};


//> IGQY8.ShowLogin
IGQY8.prototype.ShowLogin = function(callback) {

    // Initialized?
    if (!this.Initialized) {
        console.log("[!] Y8 SDK not initialized");
        if (callback != null) {callback.call("");}
        return;
    }

    // Callback
    this.Callbacks.Login = callback;

    // Show login dialog
    ID.login(IGQ.Y8.LoginCallback);

};


//> IGQY8.IsLogged
IGQY8.prototype.IsLogged = function() {

    return this.Status === "logged";

};


//> IGQY8.SubmitCups
IGQY8.prototype.SubmitCups = function(cups) {



};