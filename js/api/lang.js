//> GameLang constructor
function GameLang () {

    this.Current = "en";
    this.Entries = [];

} // GameLang constructor


//> GameLang.SetLang
GameLang.prototype.SetLang = function(lang) {

    this.Current = lang;
    this.ResetEntries();

};


//> GameLang.DefineEntries
GameLang.prototype.DefineEntries = function() {


    // Language selection
    this.Selection = [];
    this.Selection['en'] = "English";
    this.Selection['fr'] = "Français";
    this.Selection['pt'] = "Português";
    this.Selection['es'] = "Español";
    this.Selection['de'] = "Deutsche";
    this.Selection['it'] = "Italiano";


    //===============================>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>
    // Descriptions
    // Terrain descriptions
    this.Desc = {};
    //
    this.Desc.Terrain = [];
    //
    this.Desc.Terrain['forest']    = new LangEntry();
    this.Desc.Terrain['forest'].en = "forest";
    this.Desc.Terrain['forest'].fr = "forêt";
    this.Desc.Terrain['forest'].pt = "floresta";
    this.Desc.Terrain['forest'].es = "bosque";
    this.Desc.Terrain['forest'].de = "Wald";
    this.Desc.Terrain['forest'].it = "foresta";
    this.Desc.Terrain['forest'].xx = "";
    //
    this.Desc.Terrain['water']    = new LangEntry();
    this.Desc.Terrain['water'].en = "water";
    this.Desc.Terrain['water'].fr = "océan";
    this.Desc.Terrain['water'].pt = "água";
    this.Desc.Terrain['water'].es = "agua";
    this.Desc.Terrain['water'].de = "Wasser";
    this.Desc.Terrain['water'].it = "acqua";
    this.Desc.Terrain['water'].xx = "";
    //
    this.Desc.Terrain['dirt']    = new LangEntry();
    this.Desc.Terrain['dirt'].en = "dirt";
    this.Desc.Terrain['dirt'].fr = "terre";
    this.Desc.Terrain['dirt'].pt = "terra";
    this.Desc.Terrain['dirt'].es = "barro";
    this.Desc.Terrain['dirt'].de = "Schlamm";
    this.Desc.Terrain['dirt'].it = "terra";
    this.Desc.Terrain['dirt'].xx = "";
    //
    this.Desc.Terrain['desert']    = new LangEntry();
    this.Desc.Terrain['desert'].en = "desert";
    this.Desc.Terrain['desert'].fr = "désert";
    this.Desc.Terrain['desert'].pt = "deserto";
    this.Desc.Terrain['desert'].es = "desierto";
    this.Desc.Terrain['desert'].de = "Wüsten";
    this.Desc.Terrain['desert'].it = "deserto";
    this.Desc.Terrain['desert'].xx = "";
    //
    this.Desc.Terrain['plains']    = new LangEntry();
    this.Desc.Terrain['plains'].en = "plains";
    this.Desc.Terrain['plains'].fr = "plaine";
    this.Desc.Terrain['plains'].pt = "planícies";
    this.Desc.Terrain['plains'].es = "llanuras";
    this.Desc.Terrain['plains'].de = "Ebenen";
    this.Desc.Terrain['plains'].it = "pianure";
    this.Desc.Terrain['plains'].xx = "";
    //
    this.Desc.Terrain['mountain']    = new LangEntry();
    this.Desc.Terrain['mountain'].en = "mountain";
    this.Desc.Terrain['mountain'].fr = "montagne";
    this.Desc.Terrain['mountain'].pt = "montanhas";
    this.Desc.Terrain['mountain'].es = "montañas";
    this.Desc.Terrain['mountain'].de = "Berg";
    this.Desc.Terrain['mountain'].it = "montagne";
    this.Desc.Terrain['mountain'].xx = "";

    // Resources descriptions
    this.Desc.Resources = [];
    //
    this.Desc.Resources['forest']    = new LangEntry();
    this.Desc.Resources['forest'].en = "wood";
    this.Desc.Resources['forest'].fr = "bois";
    this.Desc.Resources['forest'].pt = "Madeira";
    this.Desc.Resources['forest'].es = "Madera";
    this.Desc.Resources['forest'].de = "Holz";
    this.Desc.Resources['forest'].it = "Madera";
    this.Desc.Resources['forest'].xx = "";
    //
    this.Desc.Resources['water']    = new LangEntry();
    this.Desc.Resources['water'].en = "fish";
    this.Desc.Resources['water'].fr = "poisson";
    this.Desc.Resources['water'].pt = "peixe";
    this.Desc.Resources['water'].es = "pescados";
    this.Desc.Resources['water'].de = "Fisch";
    this.Desc.Resources['water'].it = "pesce";
    this.Desc.Resources['water'].xx = "";
    //
    this.Desc.Resources['dirt']    = new LangEntry();
    this.Desc.Resources['dirt'].en = "bricks";
    this.Desc.Resources['dirt'].fr = "briques";
    this.Desc.Resources['dirt'].pt = "tijolos";
    this.Desc.Resources['dirt'].es = "ladrillos";
    this.Desc.Resources['dirt'].de = "Backstein";
    this.Desc.Resources['dirt'].it = "laterizi";
    this.Desc.Resources['dirt'].xx = "";
    //
    this.Desc.Resources['desert']    = new LangEntry();
    this.Desc.Resources['desert'].en = "iron";
    this.Desc.Resources['desert'].fr = "fer";
    this.Desc.Resources['desert'].pt = "ferro";
    this.Desc.Resources['desert'].es = "hierro";
    this.Desc.Resources['desert'].de = "Eisen";
    this.Desc.Resources['desert'].it = "ferro";
    this.Desc.Resources['desert'].xx = "";
    //
    this.Desc.Resources['plains']    = new LangEntry();
    this.Desc.Resources['plains'].en = "grain";
    this.Desc.Resources['plains'].fr = "céréales";
    this.Desc.Resources['plains'].pt = "Grãos";
    this.Desc.Resources['plains'].es = "Granos";
    this.Desc.Resources['plains'].de = "Korn";
    this.Desc.Resources['plains'].it = "cereali";
    this.Desc.Resources['plains'].xx = "";
    //
    this.Desc.Resources['mountain']    = new LangEntry();
    this.Desc.Resources['mountain'].en = "gems";
    this.Desc.Resources['mountain'].fr = "gemmes";
    this.Desc.Resources['mountain'].pt = "Gemas";
    this.Desc.Resources['mountain'].es = "Gemas";
    this.Desc.Resources['mountain'].de = "Edelsteine";
    this.Desc.Resources['mountain'].it = "gemme";
    this.Desc.Resources['mountain'].xx = "";

    // Game modes
    this.Desc.Battle    = new LangEntry();
    this.Desc.Battle.en = "Multiplayer battle with 4 players";
    this.Desc.Battle.fr = "Bataille avec 4 joueurs";
    this.Desc.Battle.pt = "Batalha multijogadores entre 4 jogadores";
    this.Desc.Battle.es = "Batalla multijugador con 4 jugadores";
    this.Desc.Battle.de = "Multiplayer-Kampf mit 4 Spielern";
    this.Desc.Battle.it = "Battaglia multiplayer tra 4 giocatori";
    this.Desc.Battle.xx = "";
    //
    this.Desc.Practice    = new LangEntry();
    this.Desc.Practice.en = "Battle against AI";
    this.Desc.Practice.fr = "Bataille contre des robots";
    this.Desc.Practice.pt = "Batalha contra a IA";
    this.Desc.Practice.es = "Batalla contra la IA";
    this.Desc.Practice.de = "Kampf gegen die KI";
    this.Desc.Practice.it = "Battaglia contro l'IA";
    this.Desc.Practice.xx = "";
    //===============================>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>


    //===============================>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>
    // Castle perks
    this.Castle1 = {};
    this.Castle1.Line1    = new LangEntry();
    this.Castle1.Line1.en = "Castle counts as a plain hammer tile";
    this.Castle1.Line1.fr = "Le château compte comme une pièce marteau de plaine.";
    this.Castle1.Line1.pt = "O castelo conta como um terreno de planície com um martelo";
    this.Castle1.Line1.es = "El castillo cuenta como una tierra llana con un martillo.";
    this.Castle1.Line1.de = "Die Burg zählt als Flachland mit einem Hammer";
    this.Castle1.Line1.it = "Il castello conta come un semplice pezzo di martello";
    this.Castle1.Line1.xx = "";
    //
    this.Castle2 = {};
    this.Castle2.Line1    = new LangEntry();
    this.Castle2.Line1.en = "Forest tiles connected to castle produce +2 wood and castle counts as a forest tile";
    this.Castle2.Line1.fr = "Les tuiles forêt adjacentes au château produisent +2 bois et le château compte comme une tuile forêt.";
    this.Castle2.Line1.pt = "Terrenos de floresta conectados ao castelo ganham +2 madeiras e o castelo conta como um terreno de floresta";
    this.Castle2.Line1.es = "La tierra forestal conectada al castillo gana +2 madera y el castillo cuenta como tierra tipo bosque";
    this.Castle2.Line1.de = "Mit der Burg verbundene Waldplättchen produzieren +2 Holz und die Burg zählt als Waldplättchen";
    this.Castle2.Line1.it = "Le tessere foresta adiacenti al castello producono +2 legni e il castello conta come tessera foresta.";
    this.Castle2.Line1.xx = "";
    //
    this.Castle3 = {};
    this.Castle3.Line1    = new LangEntry();
    this.Castle3.Line1.en = "Market value of iron is increased and castle counts as a desert tile";
    this.Castle3.Line1.fr = "La valeur du fer est augmentée et le château compte comme une tuile désert.";
    this.Castle3.Line1.pt = "O valor de mercado do ferro aumenta e o castelo conta como um terreno de tipo deserto";
    this.Castle3.Line1.es = "El valor de mercado del hierro aumenta y el castillo cuenta como una tierra de tipo desértico.";
    this.Castle3.Line1.de = "Der Marktwert von Eisen wird erhöht und die Burg zählt als Wüstenplättchen";
    this.Castle3.Line1.it = "Il valore di mercato del ferro viene aumentato e il castello conta come una tessera del deserto";
    this.Castle3.Line1.xx = "";
    //
    this.Castle4 = {};
    this.Castle4.Line1    = new LangEntry();
    this.Castle4.Line1.en = "Castle counts as a mountain resource tile";
    this.Castle4.Line1.fr = "Le château compte comme une tuile ressource de montagne";
    this.Castle4.Line1.pt = "O castelo conta como um terreno de tipo montanha com um recurso";
    this.Castle4.Line1.es = "El castillo cuenta como un terreno tipo montaña con un recurso";
    this.Castle4.Line1.de = "Schloss zählt als Bergressourcenplättchen";
    this.Castle4.Line1.it = "Il castello conta come una tessera risorsa di montagna";
    this.Castle4.Line1.xx = "";
    //===============================>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>


    //===============================>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>
    // How to's
    this.HowTo = {};
    //
    this.HowTo.Choice1A    = new LangEntry();
    this.HowTo.Choice1B    = new LangEntry();
    this.HowTo.Choice1A.en = "Tap on a piece to set";
    this.HowTo.Choice1B.en = "your first choice";
    this.HowTo.Choice1A.fr = "Appuyez sur votre";
    this.HowTo.Choice1B.fr = "1er choix";
    this.HowTo.Choice1A.pt = "Toque na sua";
    this.HowTo.Choice1B.pt = "primeira escolha";
    this.HowTo.Choice1A.es = "Toca tu primera";
    this.HowTo.Choice1B.es = "opción";
    this.HowTo.Choice1A.de = "Tippen Sie auf";
    this.HowTo.Choice1B.de = "Ihre erste Wahl";
    this.HowTo.Choice1A.it = "Premi il tuo";
    this.HowTo.Choice1B.it = "prima scelta";
    this.HowTo.Choice1A.xx = "";
    this.HowTo.Choice1B.xx = "";
    //
    this.HowTo.Choice2A    = new LangEntry();
    this.HowTo.Choice2B    = new LangEntry();
    this.HowTo.Choice2A.en = "Tap on a piece to set";
    this.HowTo.Choice2B.en = "your second choice";
    this.HowTo.Choice2A.fr = "Appuyez sur votre";
    this.HowTo.Choice2B.fr = "2e choix";
    this.HowTo.Choice2A.pt = "Toque na sua";
    this.HowTo.Choice2B.pt = "segunda escolha";
    this.HowTo.Choice2A.es = "Toca tu segunda";
    this.HowTo.Choice2B.es = "opción";
    this.HowTo.Choice2A.de = "Tippen Sie auf";
    this.HowTo.Choice2B.de = "Ihre zweite Wahl";
    this.HowTo.Choice2A.it = "Premi il tuo";
    this.HowTo.Choice2B.it = "2a scelta";
    this.HowTo.Choice2A.xx = "";
    this.HowTo.Choice2B.xx = "";
    //
    this.HowTo.Choice3A    = new LangEntry();
    this.HowTo.Choice3B    = new LangEntry();
    this.HowTo.Choice3A.en = "Tap on a piece to set";
    this.HowTo.Choice3B.en = "your third choice";
    this.HowTo.Choice3A.fr = "Appuyez sur votre";
    this.HowTo.Choice3B.fr = "3e choix";
    this.HowTo.Choice3A.pt = "Toque na sua";
    this.HowTo.Choice3B.pt = "terceira escolha";
    this.HowTo.Choice3A.es = "Toca tu tercera";
    this.HowTo.Choice3B.es = "opción";
    this.HowTo.Choice3A.de = "Tippen Sie auf";
    this.HowTo.Choice3B.de = "Ihre dritte Wahl";
    this.HowTo.Choice3A.it = "Premi il tuo";
    this.HowTo.Choice3B.it = "3a scelta";
    this.HowTo.Choice3A.xx = "";
    this.HowTo.Choice3B.xx = "";
    //
    this.HowTo.SetBidA    = new LangEntry();
    this.HowTo.SetBidB    = new LangEntry();
    this.HowTo.SetBidA.en = "Place your bid";
    this.HowTo.SetBidB.en = "";
    this.HowTo.SetBidA.fr = "Placez votre mise";
    this.HowTo.SetBidB.fr = "";
    this.HowTo.SetBidA.pt = "Faça seu lance";
    this.HowTo.SetBidB.pt = "";
    this.HowTo.SetBidA.es = "Haz tu oferta";
    this.HowTo.SetBidB.es = "";
    this.HowTo.SetBidA.de = "Geben Sie Ihr";
    this.HowTo.SetBidB.de = "Gebot ab";
    this.HowTo.SetBidA.it = "Fai la tua scommessa";
    this.HowTo.SetBidB.it = "";
    this.HowTo.SetBidA.xx = "";
    this.HowTo.SetBidB.xx = "";
    //
    this.HowTo.Expand1    = new LangEntry();
    this.HowTo.Expand2    = new LangEntry();
    this.HowTo.Expand1.en = "Rotate and place piece";
    this.HowTo.Expand2.en = "in your kingdom";
    this.HowTo.Expand1.fr = "Tournez et placez";
    this.HowTo.Expand2.fr = "votre pièce";
    this.HowTo.Expand1.pt = "Gire e coloque a peça";
    this.HowTo.Expand2.pt = "no seu reinado";
    this.HowTo.Expand1.es = "Rotar y colocar la pieza";
    this.HowTo.Expand2.es = "en su reinado";
    this.HowTo.Expand1.de = "Drehen Sie und";
    this.HowTo.Expand2.de = "platzieren Sie Ihr Stück";
    this.HowTo.Expand1.it = "Girare e posizionare";
    this.HowTo.Expand2.it = "la tua stanza";
    this.HowTo.Expand1.xx = "";
    this.HowTo.Expand2.xx = "";
    //===============================>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>


    //===============================>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>
    // Words
    this.Words = {};
    this.Words.Reward    = new LangEntry();
    this.Words.Reward.en = "reward";
    this.Words.Reward.fr = "récompense";
    this.Words.Reward.pt = "recompensa";
    this.Words.Reward.es = "recompensa";
    this.Words.Reward.de = "Belohnung";
    this.Words.Reward.it = "ricompensa";
    this.Words.Reward.xx = "";
    //
    this.Words.Turn    = new LangEntry();
    this.Words.Turn.en = "Turn";
    this.Words.Turn.fr = "Tour";
    this.Words.Turn.pt = "Turno";
    this.Words.Turn.es = "Giro";
    this.Words.Turn.de = "Wende";
    this.Words.Turn.it = "Giro";
    this.Words.Turn.xx = "";
    //
    this.Words.Choice    = new LangEntry();
    this.Words.Choice.en = "Choice";
    this.Words.Choice.fr = "Choix";
    this.Words.Choice.pt = "Escolha";
    this.Words.Choice.es = "Elección";
    this.Words.Choice.de = "Wahl";
    this.Words.Choice.it = "Scelta";
    this.Words.Choice.xx = "";
    //
    this.Words.YouGet    = new LangEntry();
    this.Words.YouGet.en = "You get";
    this.Words.YouGet.fr = "Vous obtenez";
    this.Words.YouGet.pt = "Você recebe";
    this.Words.YouGet.es = "Usted obtiene";
    this.Words.YouGet.de = "Du erhältst";
    this.Words.YouGet.it = "Hai capito";
    this.Words.YouGet.xx = "";
    //
    this.Words.TheyGet    = new LangEntry();
    this.Words.TheyGet.en = "They get";
    this.Words.TheyGet.fr = "Ils obtiennent";
    this.Words.TheyGet.pt = "Eles recebem";
    this.Words.TheyGet.es = "Ellos reciben";
    this.Words.TheyGet.de = "Sie bekommen";
    this.Words.TheyGet.it = "Loro ottengono";
    this.Words.TheyGet.xx = "";
    //
    this.Words.Cost    = new LangEntry();
    this.Words.Cost.en = "Cost";
    this.Words.Cost.fr = "Coût";
    this.Words.Cost.pt = "Custo";
    this.Words.Cost.es = "Costo";
    this.Words.Cost.de = "Kosten";
    this.Words.Cost.it = "Costo";
    this.Words.Cost.xx = "";
    //
    this.Words.Choice2    = new LangEntry();
    this.Words.Choice2.en = "2nd choice";
    this.Words.Choice2.fr = "2e choix";
    this.Words.Choice2.pt = "2a escolha";
    this.Words.Choice2.es = "2da opción";
    this.Words.Choice2.de = "2. Wahl";
    this.Words.Choice2.it = "2a scelta";
    this.Words.Choice2.xx = "";
    //
    this.Words.Choice3    = new LangEntry();
    this.Words.Choice3.en = "3rd choice";
    this.Words.Choice3.fr = "3e choix";
    this.Words.Choice3.pt = "3a escolha";
    this.Words.Choice3.es = "3da opción";
    this.Words.Choice3.de = "3. Wahl";
    this.Words.Choice3.it = "3a scelta";
    this.Words.Choice3.xx = "";
    //
    this.Words.Choice4    = new LangEntry();
    this.Words.Choice4.en = "4th choice";
    this.Words.Choice4.fr = "4e choix";
    this.Words.Choice4.pt = "4a escolha";
    this.Words.Choice4.es = "4da opción";
    this.Words.Choice4.de = "4. Wahl";
    this.Words.Choice4.it = "4a scelta";
    this.Words.Choice4.xx = "";
    //
    this.Words.Change    = new LangEntry();
    this.Words.Change.en = "Change";
    this.Words.Change.fr = "Modifier";
    this.Words.Change.pt = "Alterar";
    this.Words.Change.es = "Cambio";
    this.Words.Change.de = "Ändern";
    this.Words.Change.it = "Cambiare";
    this.Words.Change.xx = "";
    //
    this.Words.You    = new LangEntry();
    this.Words.You.en = "You";
    this.Words.You.fr = "Vous";
    this.Words.You.pt = "Você";
    this.Words.You.es = "Tú";
    this.Words.You.de = "Du";
    this.Words.You.it = "Tu";
    this.Words.You.xx = "";
    //
    this.Words.Market    = new LangEntry();
    this.Words.Market.en = "Market";
    this.Words.Market.fr = "Marché";
    this.Words.Market.pt = "Mercado";
    this.Words.Market.es = "Mercado";
    this.Words.Market.de = "Markt";
    this.Words.Market.it = "Mercato";
    this.Words.Market.xx = "";
    //
    this.Words.Ranking    = new LangEntry();
    this.Words.Ranking.en = "Ranking";
    this.Words.Ranking.fr = "Classement";
    this.Words.Ranking.pt = "Classificação";
    this.Words.Ranking.es = "Clasificación";
    this.Words.Ranking.de = "Rangfolge";
    this.Words.Ranking.it = "Classifica";
    this.Words.Ranking.xx = "";

    //
    this.Words.NewPlayer    = new LangEntry();
    this.Words.NewPlayer.en = "New player";
    this.Words.NewPlayer.fr = "Nouveau joueur";
    this.Words.NewPlayer.pt = "Novo jogador";
    this.Words.NewPlayer.es = "Nuevo jugador";
    this.Words.NewPlayer.de = "Neuer Spieler";
    this.Words.NewPlayer.it = "Nuovo giocatore";
    this.Words.NewPlayer.xx = "";

    //===============================>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>


    //===============================>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>
    // Captions
    this.Captions = {};
    //
    this.Captions.SelectLang    = new LangEntry();
    this.Captions.SelectLang.en = "Language selection";
    this.Captions.SelectLang.fr = "Langue";
    this.Captions.SelectLang.pt = "Seleção de idioma";
    this.Captions.SelectLang.es = "Selección de idioma";
    this.Captions.SelectLang.de = "Sprachauswahl";
    this.Captions.SelectLang.it = "Selezione della lingua";
    this.Captions.SelectLang.xx = "";
    //
    this.Captions.SelectAvatar    = new LangEntry();
    this.Captions.SelectAvatar.en = "Select your avatar";
    this.Captions.SelectAvatar.fr = "Choisissez votre avatar";
    this.Captions.SelectAvatar.pt = "Selecione o seu avatar";
    this.Captions.SelectAvatar.es = "Selecciona tu avatar";
    this.Captions.SelectAvatar.de = "Wähle deinen Avatar aus";
    this.Captions.SelectAvatar.it = "Seleziona il tuo avatar";
    this.Captions.SelectAvatar.xx = "";
    //
    this.Captions.UnlockAvatars    = new LangEntry();
    this.Captions.UnlockAvatars.en = "Unlock premium avatars";
    this.Captions.UnlockAvatars.fr = "Débloquer des avatars premium";
    this.Captions.UnlockAvatars.pt = "Destrave avatares premium";
    this.Captions.UnlockAvatars.es = "Desbloquear avatares premium";
    this.Captions.UnlockAvatars.de = "Schalte Premium-Avatare frei";
    this.Captions.UnlockAvatars.it = "Sblocca avatar premium";
    this.Captions.UnlockAvatars.xx = "";
    //
    this.Captions.UnlockAvatar    = new LangEntry();
    this.Captions.UnlockAvatar.en = "Unlock this avatar?";
    this.Captions.UnlockAvatar.fr = "Débloquer cet avatar?";
    this.Captions.UnlockAvatar.pt = "Destravar este avatar?";
    this.Captions.UnlockAvatar.es = "¿Desbloquear este avatar?";
    this.Captions.UnlockAvatar.de = "Diesen Avatar freischalten?";
    this.Captions.UnlockAvatar.it = "Sblocca questo avatar?";
    this.Captions.UnlockAvatar.xx = "";
    //
    this.Captions.SelectCastle    = new LangEntry();
    this.Captions.SelectCastle.en = "Select your castle";
    this.Captions.SelectCastle.fr = "Choisissez votre château";
    this.Captions.SelectCastle.pt = "Selecione seu castelo";
    this.Captions.SelectCastle.es = "Selecciona tu castillo";
    this.Captions.SelectCastle.de = "Wähle dein Schloss aus";
    this.Captions.SelectCastle.it = "Seleziona il tuo castello";
    this.Captions.SelectCastle.xx = "";
    //
    this.Captions.Opponents    = new LangEntry();
    this.Captions.Opponents.en = "Waiting for opponents";
    this.Captions.Opponents.fr = "En attente d'adversaires";
    this.Captions.Opponents.pt = "Esperando oponentes";
    this.Captions.Opponents.es = "Esperando a los oponentes";
    this.Captions.Opponents.de = "Warten auf Gegner";
    this.Captions.Opponents.it = "In attesa di avversari";
    this.Captions.Opponents.xx = "";
    //
    this.Captions.CardType    = new LangEntry();
    this.Captions.CardType.en = "Select a challenge type";
    this.Captions.CardType.fr = "Choisir un type de défi";
    this.Captions.CardType.pt = "Selecione um tipo de desafio";
    this.Captions.CardType.es = "Seleccione un tipo de desafío";
    this.Captions.CardType.de = "Wählen Sie einen Herausforderungstyp";
    this.Captions.CardType.it = "Seleziona un tipo di sfida";
    this.Captions.CardType.xx = "";
    //
    this.Captions.BuyCards    = new LangEntry();
    this.Captions.BuyCards.en = "Buy Challenge Cards";
    this.Captions.BuyCards.fr = "Acheter des cartes défi";
    this.Captions.BuyCards.pt = "Comprar cartas";
    this.Captions.BuyCards.es = "Comprar cartas";
    this.Captions.BuyCards.de = "Karten kaufen";
    this.Captions.BuyCards.it = "Acquista le carte sfida";
    this.Captions.BuyCards.xx = "";
    //
    this.Captions.GetCoins    = new LangEntry();
    this.Captions.GetCoins.en = "Get Iron Coins";
    this.Captions.GetCoins.fr = "Obtenir des pièces de fer";
    this.Captions.GetCoins.pt = "Obter moedas de ferro";
    this.Captions.GetCoins.es = "Consigue monedas de hierro";
    this.Captions.GetCoins.de = "Holen Sie sich Eisenmünzen";
    this.Captions.GetCoins.it = "Ottieni monete di ferro";
    this.Captions.GetCoins.xx = "";
    //
    this.Captions.MyCards    = new LangEntry();
    this.Captions.MyCards.en = "My Challenge Cards";
    this.Captions.MyCards.fr = "Mes cartes défi";
    this.Captions.MyCards.pt = "Minhas cartas";
    this.Captions.MyCards.es = "Mis cartas";
    this.Captions.MyCards.de = "Meine Karten";
    this.Captions.MyCards.it = "Le mie carte sfida";
    this.Captions.MyCards.xx = "";
    //
    this.Captions.SelectCard    = new LangEntry();
    this.Captions.SelectCard.en = "Select a challenge card";
    this.Captions.SelectCard.fr = "Choisir une carte défi";
    this.Captions.SelectCard.pt = "Selecione uma carta de desafio";
    this.Captions.SelectCard.es = "Selecciona una carta de desafío";
    this.Captions.SelectCard.de = "Wähle eine Herausforderungskarte aus";
    this.Captions.SelectCard.it = "Seleziona una carta sfida";
    this.Captions.SelectCard.xx = "";
    //
    this.Captions.Settings    = new LangEntry();
    this.Captions.Settings.en = "Settings";
    this.Captions.Settings.fr = "Paramètres";
    this.Captions.Settings.pt = "Configurações";
    this.Captions.Settings.es = "Configuraciones";
    this.Captions.Settings.de = "Einstellungen";
    this.Captions.Settings.it = "Impostazioni";
    this.Captions.Settings.xx = "";
    //
    this.Captions.Reward    = new LangEntry();
    this.Captions.Reward.en = "Reward";
    this.Captions.Reward.fr = "Récompense";
    this.Captions.Reward.pt = "Recompensa";
    this.Captions.Reward.es = "Recompensa";
    this.Captions.Reward.de = "Belohnung";
    this.Captions.Reward.it = "Ricompensa";
    this.Captions.Reward.xx = "";
    //
    this.Captions.Battle    = new LangEntry();
    this.Captions.Battle.en = "Multiplayer";
    this.Captions.Battle.fr = "Multijoueur";
    this.Captions.Battle.pt = "Multijogadores";
    this.Captions.Battle.es = "Multijugador";
    this.Captions.Battle.de = "Multiplayer";
    this.Captions.Battle.it = "Multiplayer";
    this.Captions.Battle.xx = "";
    //
    this.Captions.Practice    = new LangEntry();
    this.Captions.Practice.en = "Practice Mode";
    this.Captions.Practice.fr = "Mode pratique";
    this.Captions.Practice.pt = "Treinamento";
    this.Captions.Practice.es = "Modo de práctica";
    this.Captions.Practice.de = "Übungsmodus";
    this.Captions.Practice.it = "Modalità pratica";
    this.Captions.Practice.xx = "";
    //
    this.Captions.BidResults    = new LangEntry();
    this.Captions.BidResults.en = "Bidding Results";
    this.Captions.BidResults.fr = "Résultats";
    this.Captions.BidResults.pt = "Resultados";
    this.Captions.BidResults.es = "Licitación";
    this.Captions.BidResults.de = "Gebotsergebnisse";
    this.Captions.BidResults.it = "Risultati";
    this.Captions.BidResults.xx = "";
    //
    this.Captions.EndOfTurn    = new LangEntry();
    this.Captions.EndOfTurn.en = "End of Turn";
    this.Captions.EndOfTurn.fr = "Fin du tour";
    this.Captions.EndOfTurn.pt = "Fim do turno";
    this.Captions.EndOfTurn.es = "Fin de turno";
    this.Captions.EndOfTurn.de = "Ende der Runde";
    this.Captions.EndOfTurn.it = "Fine del turno";
    this.Captions.EndOfTurn.xx = "";
    //
    this.Captions.Production    = new LangEntry();
    this.Captions.Production.en = "Your production";
    this.Captions.Production.fr = "Votre production";
    this.Captions.Production.pt = "Sua produção";
    this.Captions.Production.es = "Su producción";
    this.Captions.Production.de = "Ihre Produktion";
    this.Captions.Production.it = "La tua produzione";
    this.Captions.Production.xx = "";
    //
    this.Captions.GameResults    = new LangEntry();
    this.Captions.GameResults.en = "Game Results";
    this.Captions.GameResults.fr = "Fin de la partie";
    this.Captions.GameResults.pt = "Resultados da partida";
    this.Captions.GameResults.es = "Resultados del partido";
    this.Captions.GameResults.de = "Spielergebnisse";
    this.Captions.GameResults.it = "Risultati del gioco";
    this.Captions.GameResults.xx = "";
    //
    this.Captions.AccountVerified    = new LangEntry();
    this.Captions.AccountVerified.en = "Account is verified";
    this.Captions.AccountVerified.fr = "Compte protégé";
    this.Captions.AccountVerified.pt = "Conta verificada";
    this.Captions.AccountVerified.es = "Cuenta verificada";
    this.Captions.AccountVerified.de = "Konto wird verifiziert";
    this.Captions.AccountVerified.it = "Account protetto";
    this.Captions.AccountVerified.xx = "";
    //
    this.Captions.Music    = new LangEntry();
    this.Captions.Music.en = "Music";
    this.Captions.Music.fr = "Musique";
    this.Captions.Music.pt = "Música";
    this.Captions.Music.es = "Música";
    this.Captions.Music.de = "Musik";
    this.Captions.Music.it = "Musica";
    this.Captions.Music.xx = "";
    //
    this.Captions.Sounds    = new LangEntry();
    this.Captions.Sounds.en = "Sounds";
    this.Captions.Sounds.fr = "Effets sonores";
    this.Captions.Sounds.pt = "Sons";
    this.Captions.Sounds.es = "Efectos de sonido";
    this.Captions.Sounds.de = "Soundeffekte";
    this.Captions.Sounds.it = "Effetti sonori";
    this.Captions.Sounds.xx = "";
    //
    this.Captions.MoveKingdom    = new LangEntry();
    this.Captions.MoveKingdom.en = "Move kingdom";
    this.Captions.MoveKingdom.fr = "Déplacer le royaume";
    this.Captions.MoveKingdom.pt = "Mover reinado";
    this.Captions.MoveKingdom.es = "Mover reino";
    this.Captions.MoveKingdom.de = "Bewege das Königreich";
    this.Captions.MoveKingdom.it = "Sposta il regno";
    this.Captions.MoveKingdom.xx = "";
    //
    this.Captions.PageXY    = new LangEntry();
    this.Captions.PageXY.en = "Page XXX / YYY";
    this.Captions.PageXY.fr = "Page XXX / YYY";
    this.Captions.PageXY.pt = "Página XXX / YYY";
    this.Captions.PageXY.es = "Página XXX / YYY";
    this.Captions.PageXY.de = "Seite XXX / YYY";
    this.Captions.PageXY.it = "Pagina XXX / YYY";
    this.Captions.PageXY.xx = "";
    //
    this.Captions.TurnXY    = new LangEntry();
    this.Captions.TurnXY.en = "Turn XXX / YYY";
    this.Captions.TurnXY.fr = "Tour XXX / YYY";
    this.Captions.TurnXY.pt = "Turno XXX/YYY";
    this.Captions.TurnXY.es = "Turno XXX/YYY";
    this.Captions.TurnXY.de = "Wende XXX/YYY";
    this.Captions.TurnXY.it = "Turno XXX / YYY";
    this.Captions.TurnXY.xx = "";
    //
    this.Captions.WatchVideo    = new LangEntry();
    this.Captions.WatchVideo.en = "Watch a video";
    this.Captions.WatchVideo.fr = "Regarder une vidéo";
    this.Captions.WatchVideo.pt = "Assista um video";
    this.Captions.WatchVideo.es = "Ver un video";
    this.Captions.WatchVideo.de = "Ein Video anschauen";
    this.Captions.WatchVideo.it = "Guarda un video";
    this.Captions.WatchVideo.xx = "";
    //
    this.Captions.RewardCollected    = new LangEntry();
    this.Captions.RewardCollected.en = "Reward collected!";
    this.Captions.RewardCollected.fr = "Récompense reçue!";
    this.Captions.RewardCollected.pt = "Recompensa coletada!";
    this.Captions.RewardCollected.es = "Recompensa recogida!";
    this.Captions.RewardCollected.de = "Belohnung gesammelt!";
    this.Captions.RewardCollected.it = "Ricompensa raccolta!";
    this.Captions.RewardCollected.xx = "";
    //
    this.Captions.Leagues    = new LangEntry();
    this.Captions.Leagues.en = "Leagues";
    this.Captions.Leagues.fr = "Ligues";
    this.Captions.Leagues.pt = "Ligas";
    this.Captions.Leagues.es = "Ligas";
    this.Captions.Leagues.de = "Ligen";
    this.Captions.Leagues.it = "Leghe";
    this.Captions.Leagues.xx = "";
    //
    this.Captions.LoadAnotherAcc    = new LangEntry();
    this.Captions.LoadAnotherAcc.en = "Load another account";
    this.Captions.LoadAnotherAcc.fr = "Charger un autre compte";
    this.Captions.LoadAnotherAcc.pt = "Carregar outra conta";
    this.Captions.LoadAnotherAcc.es = "Cargar otra cuenta";
    this.Captions.LoadAnotherAcc.de = "Laden Sie ein anderes Konto";
    this.Captions.LoadAnotherAcc.it = "Carica un altro account";
    this.Captions.LoadAnotherAcc.xx = "";
    //
    this.Captions.LoadExistingAcc = new LangEntry();
    this.Captions.LoadExistingAcc.en = "Load existing game account";
    this.Captions.LoadExistingAcc.fr = "Charger un compte existant";
    this.Captions.LoadExistingAcc.pt = "Carregar uma conta de jogo existente";
    this.Captions.LoadExistingAcc.es = "Cargar cuenta de juego existente";
    this.Captions.LoadExistingAcc.de = "Laden Sie das vorhandene Spielkonto";
    this.Captions.LoadExistingAcc.it = "Carica l'account di gioco esistente";
    this.Captions.LoadExistingAcc.xx = "";
    //
    this.Captions.VerifyAcc = new LangEntry();
    this.Captions.VerifyAcc.en = "Verify game account";
    this.Captions.VerifyAcc.fr = "Protéger votre compte";
    this.Captions.VerifyAcc.pt = "Proteja sua conta";
    this.Captions.VerifyAcc.es = "Protege tu cuenta";
    this.Captions.VerifyAcc.de = "Schützen Sie Ihr Konto";
    this.Captions.VerifyAcc.it = "Proteggi il tuo account";
    this.Captions.VerifyAcc.xx = "";
    //
    this.Captions.ChooseName = new LangEntry();
    this.Captions.ChooseName.en = "Choose a user name";
    this.Captions.ChooseName.fr = "Nom d'utilisateur";
    this.Captions.ChooseName.pt = "Escolha nome de usuário";
    this.Captions.ChooseName.es = "Elige un nombre de usuario";
    this.Captions.ChooseName.de = "Wähle einen Benutzernamen";
    this.Captions.ChooseName.it = "Scegli un nome utente";
    this.Captions.ChooseName.xx = "";
    //
    this.Captions.ChooseUniqueName = new LangEntry();
    this.Captions.ChooseUniqueName.en = "Choose a new unique user name";
    this.Captions.ChooseUniqueName.fr = "Choisissez un nom d'utilisateur unique";
    this.Captions.ChooseUniqueName.pt = "Escolha um nome de usuário exclusivo";
    this.Captions.ChooseUniqueName.es = "Elige un nombre de usuario único";
    this.Captions.ChooseUniqueName.de = "Wählen Sie einen eindeutigen Benutzernamen";
    this.Captions.ChooseUniqueName.it = "Scegli un nuovo nome utente univoco";
    this.Captions.ChooseUniqueName.xx = "";
    //
    this.Captions.Pause    = new LangEntry();
    this.Captions.Pause.en = "Game Paused";
    this.Captions.Pause.fr = "Pause";
    this.Captions.Pause.pt = "Jogo Pausado";
    this.Captions.Pause.es = "Juego pausado";
    this.Captions.Pause.de = "Das Spiel pausiert";
    this.Captions.Pause.it = "Gioco in pausa";
    this.Captions.Pause.xx = "";
    //
    this.Captions.Leaderboard    = new LangEntry();
    this.Captions.Leaderboard.en = "Leaderboard";
    this.Captions.Leaderboard.fr = "Classement";
    this.Captions.Leaderboard.pt = "Melhores jogadores";
    this.Captions.Leaderboard.es = "Tabla de clasificación";
    this.Captions.Leaderboard.de = "Bestenliste";
    this.Captions.Leaderboard.it = "Classifica";
    this.Captions.Leaderboard.xx = "";
    //
    this.Captions.RewardCollected    = new LangEntry();
    this.Captions.RewardCollected.en = "Daily reward collected!";
    this.Captions.RewardCollected.fr = "Récompense journalière reçue!";
    this.Captions.RewardCollected.pt = "Recompensa diária coletada";
    this.Captions.RewardCollected.es = "Recompensa diaria recogida";
    this.Captions.RewardCollected.de = "Tägliche Belohnung gesammelt";
    this.Captions.RewardCollected.it = "Ricompensa giornaliera raccolta!";
    this.Captions.RewardCollected.xx = "";
    //
    this.Captions.DailyReward    = new LangEntry();
    this.Captions.DailyReward.en = "Daily reward";
    this.Captions.DailyReward.fr = "Récompense journalière";
    this.Captions.DailyReward.pt = "Recompensa diária";
    this.Captions.DailyReward.es = "Recompensa diaria";
    this.Captions.DailyReward.de = "Tägliche Belohnung";
    this.Captions.DailyReward.it = "Ricompensa giornaliera";
    this.Captions.DailyReward.xx = "";
    //
    this.Captions.NextReward    = new LangEntry();
    this.Captions.NextReward.en = "Next reward in XXX";
    this.Captions.NextReward.fr = "Prochaine récompense dans XXX";
    this.Captions.NextReward.pt = "Próxima recompensa em XXX";
    this.Captions.NextReward.es = "Próxima recompensa en XXX";
    this.Captions.NextReward.de = "Nächste Belohnung in XXX";
    this.Captions.NextReward.it = "Prossimo premio in XXX";
    this.Captions.NextReward.xx = "";
    //
    this.Captions.Ad    = new LangEntry();
    this.Captions.Ad.en = "Advertisement will begin shortly...";
    this.Captions.Ad.fr = "La publicité débutera sou peu ...";
    this.Captions.Ad.pt = "A publicidade vai começar em breve";
    this.Captions.Ad.es = "La publicidad comenzará en breve";
    this.Captions.Ad.de = "Die Werbung beginnt in Kürze";
    this.Captions.Ad.it = "La pubblicità inizierà a breve ...";
    this.Captions.Ad.xx = "";
    //
    this.Captions.RewardCollected    = new LangEntry();
    this.Captions.RewardCollected.en = "Reward collected!";
    this.Captions.RewardCollected.fr = "Récompense reçue!";
    this.Captions.RewardCollected.pt = "Recompensa coletada!";
    this.Captions.RewardCollected.es = "Recompensa recogida!";
    this.Captions.RewardCollected.de = "Belohnung gesammelt!";
    this.Captions.RewardCollected.it = "Ricompensa raccolta!";
    this.Captions.RewardCollected.xx = "";
    //
    this.Captions.ResumeBattle    = new LangEntry();
    this.Captions.ResumeBattle.en = "Resume battle";
    this.Captions.ResumeBattle.fr = "Continuer";
    this.Captions.ResumeBattle.pt = "Continue a partida";
    this.Captions.ResumeBattle.es = "Reanudar batalla";
    this.Captions.ResumeBattle.de = "Kampf fortsetzen";
    this.Captions.ResumeBattle.it = "Riprendi la battaglia";
    this.Captions.ResumeBattle.xx = "";
    //
    this.Captions.CompletePurchase    = new LangEntry();
    this.Captions.CompletePurchase.en = "Complete your purchase";
    this.Captions.CompletePurchase.fr = "Finaliser votre achat";
    this.Captions.CompletePurchase.pt = "Complete sua compra";
    this.Captions.CompletePurchase.es = "Completa tu compra";
    this.Captions.CompletePurchase.de = "Schließen Sie Ihren Kauf ab";
    this.Captions.CompletePurchase.it = "Completa il tuo acquisto";
    this.Captions.CompletePurchase.xx = "";
    //
    this.Captions.ContactSupport    = new LangEntry();
    this.Captions.ContactSupport.en = "Contact Support";
    this.Captions.ContactSupport.fr = "Support technique";
    this.Captions.ContactSupport.pt = "Suporte técnico";
    this.Captions.ContactSupport.es = "Soporte técnico";
    this.Captions.ContactSupport.de = "Technischer Support";
    this.Captions.ContactSupport.it = "Contatta il supporto";
    this.Captions.ContactSupport.xx = "";
    //
    this.Captions.MoreInfo    = new LangEntry();
    this.Captions.MoreInfo.en = "Learn more about HexDomin.io";
    this.Captions.MoreInfo.fr = "Informations";
    this.Captions.MoreInfo.pt = "Saiba mais sobre HexDomin.io";
    this.Captions.MoreInfo.es = "Más información sobre HexDomin.io";
    this.Captions.MoreInfo.de = "Weitere Informationen zu HexDeminio";
    this.Captions.MoreInfo.it = "Informazioni";
    this.Captions.MoreInfo.xx = "";
    //
    this.Captions.TutorialCompleted    = new LangEntry();
    this.Captions.TutorialCompleted.en = "Tutorial Completed";
    this.Captions.TutorialCompleted.fr = "Tutoriel complété";
    this.Captions.TutorialCompleted.pt = "Tutorial concluído";
    this.Captions.TutorialCompleted.es = "Tutorial completado";
    this.Captions.TutorialCompleted.de = "Tutorial abgeschlossen";
    this.Captions.TutorialCompleted.it = "Tutorial completato";
    this.Captions.TutorialCompleted.xx = "";
    //
    this.Captions.Error    = new LangEntry();
    this.Captions.Error.en = "Error";
    this.Captions.Error.fr = "Erreur";
    this.Captions.Error.pt = "Erro";
    this.Captions.Error.es = "Error";
    this.Captions.Error.de = "Error";
    this.Captions.Error.it = "Errore";
    this.Captions.Error.xx = "";
    //
    this.Captions.SpecialOffer    = new LangEntry();
    this.Captions.SpecialOffer.en = "Special Offer";
    this.Captions.SpecialOffer.fr = "Offre spéciale";
    this.Captions.SpecialOffer.pt = "Oferta especial";
    this.Captions.SpecialOffer.es = "Oferta especial";
    this.Captions.SpecialOffer.de = "Sonderangebot";
    this.Captions.SpecialOffer.it = "Offerta speciale";
    this.Captions.SpecialOffer.xx = "";
    //
    this.Captions.Pieces36    = new LangEntry();
    this.Captions.Pieces36.en = "36 pieces";
    this.Captions.Pieces36.fr = "36 pièces";
    this.Captions.Pieces36.pt = "36 peças";
    this.Captions.Pieces36.es = "36 piezas";
    this.Captions.Pieces36.de = "36 Spielsteine";
    this.Captions.Pieces36.it = "36 pezzi";
    this.Captions.Pieces36.xx = "";
    //
    this.Captions.SelectDiff    = new LangEntry();
    this.Captions.SelectDiff.en = "Select Difficulty";
    this.Captions.SelectDiff.fr = "Choisir la difficulté";
    this.Captions.SelectDiff.pt = "Selecionar a dificuldade";
    this.Captions.SelectDiff.es = "Selecciona la dificultad";
    this.Captions.SelectDiff.de = "Wählen Sie die Schwierigkeit";
    this.Captions.SelectDiff.it = "Scegli la difficoltà";
    this.Captions.SelectDiff.xx = "";
    //
    this.Captions.KongPlayers    = new LangEntry();
    this.Captions.KongPlayers.en = "Kongregate Players";
    this.Captions.KongPlayers.fr = "Joueurs Kongregate";
    this.Captions.KongPlayers.pt = "Jogadores Kongregate";
    this.Captions.KongPlayers.es = "Jugadores Kongregate";
    this.Captions.KongPlayers.de = "Kongregate Spieler";
    this.Captions.KongPlayers.it = "Giocatori di Kongregate";
    this.Captions.KongPlayers.xx = "";
    //
    this.Captions.GlobalPlayers    = new LangEntry();
    this.Captions.GlobalPlayers.en = "Global Players";
    this.Captions.GlobalPlayers.fr = "Tous les joueurs";
    this.Captions.GlobalPlayers.pt = "Todos os jogadores";
    this.Captions.GlobalPlayers.es = "Todos los jugadores";
    this.Captions.GlobalPlayers.de = "Alle Spieler";
    this.Captions.GlobalPlayers.it = "Tutti i giocatori";
    this.Captions.GlobalPlayers.xx = "";
    //
    this.Captions.PurchaseCompleted    = new LangEntry();
    this.Captions.PurchaseCompleted.en = "Purchase completed!";
    this.Captions.PurchaseCompleted.fr = "Achat complété!";
    this.Captions.PurchaseCompleted.pt = "Compra concluída!";
    this.Captions.PurchaseCompleted.es = "Compra completada!";
    this.Captions.PurchaseCompleted.de = "Kauf abgeschlossen!";
    this.Captions.PurchaseCompleted.it = "Acquisto completato!";
    this.Captions.PurchaseCompleted.xx = "";
    //
    this.Captions.ConnectToAPI    = new LangEntry();
    this.Captions.ConnectToAPI.en = "Connect to XXX";
    this.Captions.ConnectToAPI.fr = "Se connecter à XXX";
    this.Captions.ConnectToAPI.pt = "Conecte-se a XXX";
    this.Captions.ConnectToAPI.es = "Conectar a XXX";
    this.Captions.ConnectToAPI.de = "Verbinden Sie mit XXX";
    this.Captions.ConnectToAPI.it = "Connetti a XXX";
    this.Captions.ConnectToAPI.xx = "";
    //===============================>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>


    //===============================>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>
    // Email
    this.Email = {};
    this.Email.Linked    = new LangEntry();
    this.Email.Linked.en = "Enter the email address linked to your game account.";
    this.Email.Linked.fr = "Saisir l'adresse email reliée à votre compte de jeu";
    this.Email.Linked.pt = "Digite o endereço de e-mail vinculado à sua conta do jogo";
    this.Email.Linked.es = "Ingrese la dirección de correo electrónico vinculada a su cuenta de juego";
    this.Email.Linked.de = "Geben Sie die E-Mail-Adresse ein, die mit Ihrem Spielkonto verknüpft ist";
    this.Email.Linked.it = "Inserisci l'indirizzo e-mail collegato al tuo account di gioco.";
    this.Email.Linked.xx = "";
    //
    this.Email.Verify    = new LangEntry();
    this.Email.Verify.en = "Enter your email address to verify your game account.";
    this.Email.Verify.fr = "Saisir votre adresse email afin de protéger votre compte de jeu";
    this.Email.Verify.pt = "Digite seu endereço de e-mail para proteger sua conta do jogo";
    this.Email.Verify.es = "Ingrese su dirección de correo electrónico para proteger su cuenta de juego";
    this.Email.Verify.de = "Geben Sie Ihre E-Mail-Adresse ein, um Ihr Spielkonto zu schützen";
    this.Email.Verify.it = "Inserisci il tuo indirizzo e-mail per proteggere il tuo account di gioco";
    this.Email.Verify.xx = "";
    //
    this.Email.Why    = new LangEntry();
    this.Email.Why.en = "You will receive a confirmation code to your email.";
    this.Email.Why.fr = "Vous recevrez un code de confirmation.";
    this.Email.Why.pt = "Você receberá um código de confirmação.";
    this.Email.Why.es = "Recibirá un código de confirmación.";
    this.Email.Why.de = "Sie erhalten einen Bestätigungscode.";
    this.Email.Why.it = "Riceverai un codice di conferma";
    this.Email.Why.xx = "";
    //
    this.Email.InvalidCode    = new LangEntry();
    this.Email.InvalidCode.en = "Wrong confirmation code.";
    this.Email.InvalidCode.fr = "Code de confirmation erroné";
    this.Email.InvalidCode.pt = "Código de confirmação incorreto";
    this.Email.InvalidCode.es = "Código de confirmación incorrecto";
    this.Email.InvalidCode.de = "Falscher Bestätigungscode";
    this.Email.InvalidCode.it = "Codice di conferma errato.";
    this.Email.InvalidCode.xx = "";
    //
    this.Email.DeliveryError = new LangEntry();
    this.Email.DeliveryError.en = "Unable to send email. Please verify you have entered a valid email address.";
    this.Email.DeliveryError.fr = "Erreur de transmission. SVP vérifiez que vous avez bien saisi votre adresse email.";
    this.Email.DeliveryError.pt = "Não foi possível enviar o email. Verifique se você digitou um endereço de e-mail válido.";
    this.Email.DeliveryError.es = "No se puede enviar el email. Verifique que haya ingresado una dirección de correo electrónico válida";
    this.Email.DeliveryError.de = "Die Email kann nicht gesendet werden. Bitte überprüfen Sie, ob Sie eine gültige E-Mail-Adresse eingegeben haben";
    this.Email.DeliveryError.it = "Impossibile inviare e-mail. Verifica di aver inserito un indirizzo email valido.";
    this.Email.DeliveryError.xx = "";
    //
    this.Email.AccNotFound = new LangEntry();
    this.Email.AccNotFound.en = "Game account not found for given email address.";
    this.Email.AccNotFound.fr = "Aucun compte de jeu relié à cette adresse email.";
    this.Email.AccNotFound.pt = "Conta do jogo não encontrada para o endereço e-mail fornecido";
    this.Email.AccNotFound.es = "Cuenta de juego no encontrada para la dirección de correo electrónico dada";
    this.Email.AccNotFound.de = "Spielkonto für angegebene E-Mail-Adresse nicht gefunden";
    this.Email.AccNotFound.it = "Account di gioco non trovato per un determinato indirizzo email.";
    this.Email.AccNotFound.xx = "";
    //
    this.Email.EnterCode = new LangEntry();
    this.Email.EnterCode.en = "Enter the 6-digits confirmation code sent to your email.";
    this.Email.EnterCode.fr = "Saisir le code de confirmation à 6 chiffres qui vous a été transmis.";
    this.Email.EnterCode.pt = "Digite o código de confirmação de 6 dígitos enviado ao seu e-mail.";
    this.Email.EnterCode.es = "Ingrese el código de confirmación de 6 dígitos enviado a su correo electrónico.";
    this.Email.EnterCode.de = "Geben Sie den 6-stelligen Bestätigungscode ein, der an Ihre E-Mail gesendet wurde.";
    this.Email.EnterCode.it = "Inserisci il codice di conferma a 6 cifre inviato alla tua email.";
    this.Email.EnterCode.xx = "";
    //
    this.Email.InvalidInputEmail = new LangEntry();
    this.Email.InvalidInputEmail.en = "Please enter a valid email address";
    this.Email.InvalidInputEmail.fr = "Veuillez saisir une adresse email valide";
    this.Email.InvalidInputEmail.pt = "Por favor insira um endereço de e-mail válido";
    this.Email.InvalidInputEmail.es = "Por favor, introduce una dirección de correo electrónico válida";
    this.Email.InvalidInputEmail.de = "Bitte geben Sie eine gültige E-Mail-Adresse ein";
    this.Email.InvalidInputEmail.it = "Si prega di inserire un indirizzo email valido";
    this.Email.InvalidInputEmail.xx = "";
    //
    this.Email.InvalidInputCode = new LangEntry();
    this.Email.InvalidInputCode.en = "Please enter a valid 6-digits code";
    this.Email.InvalidInputCode.fr = "Veuillez saisir un code à 6 chiffres";
    this.Email.InvalidInputCode.pt = "Digite um código válido de 6 dígitos";
    this.Email.InvalidInputCode.es = "Ingrese un código válido de 6 dígitos.\n";
    this.Email.InvalidInputCode.de = "Bitte geben Sie einen gültigen 6-stelligen Code ein";
    this.Email.InvalidInputCode.it = "Inserisci un codice di 6 cifre valido";
    this.Email.InvalidInputCode.xx = "";
    //===============================>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>


    //===============================>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>
    // Safeguard
    this.Safeguard = {};
    this.Safeguard.Caption    = new LangEntry();
    this.Safeguard.Caption.en = "Safeguard your game account";
    this.Safeguard.Caption.fr = "Protéger votre compte de jeu";
    this.Safeguard.Caption.pt = "Proteja sua conta do jogo";
    this.Safeguard.Caption.es = "Protege tu cuenta de juego";
    this.Safeguard.Caption.de = "Schützen Sie Ihr Spielkonto";
    this.Safeguard.Caption.it = "Proteggi il tuo account di gioco";
    this.Safeguard.Caption.xx = "";
    //
    this.Safeguard.Why1    = new LangEntry();
    this.Safeguard.Why1.en = "- Don't lose your game progress";
    this.Safeguard.Why1.fr = "- Ne perdez pas votre progression";
    this.Safeguard.Why1.pt = "- Não perca o progresso do jogo";
    this.Safeguard.Why1.es = "- No pierdas el progreso de tu juego";
    this.Safeguard.Why1.de = "- Verliere nicht deinen Spielfortschritt";
    this.Safeguard.Why1.it = "- Non perdere i tuoi progressi di gioco";
    this.Safeguard.Why1.xx = "";
    //
    this.Safeguard.Why2    = new LangEntry();
    this.Safeguard.Why2.en = "- Play with the same account on multiple devices";
    this.Safeguard.Why2.fr = "- Jouez la même partie sur divers appareils";
    this.Safeguard.Why2.pt = "- Jogue com a mesma conta em vários dispositivos";
    this.Safeguard.Why2.es = "- Juega con la misma cuenta en múltiples dispositivos";
    this.Safeguard.Why2.de = "- Spielen Sie mit demselben Konto auf mehreren Geräten";
    this.Safeguard.Why2.it = "- Gioca con lo stesso account su più dispositivi";
    this.Safeguard.Why2.xx = "";
    //
    this.Safeguard.Why3    = new LangEntry();
    this.Safeguard.Why3.en = "- Earn a coins reward";
    this.Safeguard.Why3.fr = "- Recevez une récompense";
    this.Safeguard.Why3.pt = "- Ganhe uma recompensa em moedas";
    this.Safeguard.Why3.es = "- Gana una recompensa de monedas";
    this.Safeguard.Why3.de = "- Verdiene eine Münzprämie";
    this.Safeguard.Why3.it = "- Guadagna una ricompensa in monete";
    this.Safeguard.Why3.xx = "";
    //
    this.Safeguard.WithAPI    = new LangEntry();
    this.Safeguard.WithAPI.en = "Connect with your XXX account to protect your game progress.";
    this.Safeguard.WithAPI.fr = "Connectez-vous à votre compte XXX afin de protéger votre progression.";
    this.Safeguard.WithAPI.pt = "Faça login na sua conta XYZ para proteger seu progresso.";
    this.Safeguard.WithAPI.es = "Inicie sesión en su cuenta XYZ para proteger su progreso.";
    this.Safeguard.WithAPI.de = "Melden Sie sich bei Ihrem XYZ-Konto an, um Ihren Fortschritt zu schützen.";
    this.Safeguard.WithAPI.it = "Accedi al tuo account XXX per proteggere i tuoi progressi.";
    this.Safeguard.WithAPI.xx = "";
    //
    this.Safeguard.LoadAPI    = new LangEntry();
    this.Safeguard.LoadAPI.en = "Connect with your XXX account to load your HexDomin.io game progress.";
    this.Safeguard.LoadAPI.fr = "Connectez-vous à votre compte XXX afin de récupérer votre progression de jeu HexDomin.io.";
    this.Safeguard.LoadAPI.pt = "Conecte-se à sua conta do XXX para recuperar seu progresso no jogo HexDomin.io.";
    this.Safeguard.LoadAPI.es = "Conéctese a su cuenta XXX para recuperar el progreso de su juego HexDomin.io.";
    this.Safeguard.LoadAPI.de = "Verbinde dich mit deinem XXX-Konto, um den Fortschritt deines HexDomin.io-Spiels zu laden.";
    this.Safeguard.LoadAPI.it = "Collegati al tuo account XXX per recuperare i progressi del tuo gioco HexDomin.io.";
    this.Safeguard.LoadAPI.xx = "";
    //===============================>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>


    //===============================>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>
    // Prompts
    this.Prompts = {};
    this.Prompts.BuyCard     = new LangEntry();
    this.Prompts.BuyCard.en  = "Buy one challenge card for XXX coins?";
    this.Prompts.BuyCard.fr  = "Acheter une carte défi pour XXX pièces?";
    this.Prompts.BuyCard.pt  = "Compre uma carta de desafio por XXX moedas?";
    this.Prompts.BuyCard.es  = "¿Comprar una carta de desafío por XXX monedas?";
    this.Prompts.BuyCard.de  = "Eine Herausforderungskarte für XXX Münzen kaufen?";
    this.Prompts.BuyCard.it  = "Acquista una carta sfida per le monete XXX ?";
    this.Prompts.BuyCard.xx  = "";
    //
    this.Prompts.BuyCards    = new LangEntry();
    this.Prompts.BuyCards.en = "Buy XXX challenge cards for YYY coins?";
    this.Prompts.BuyCards.fr = "Acheter XXX cartes défi pour YYY pièces?";
    this.Prompts.BuyCards.pt = "Comprar XXX cartas de desafio por YYY moedas?";
    this.Prompts.BuyCards.es = "¿Comprar XXX cartas de desafío por YYY monedas?";
    this.Prompts.BuyCards.de = "XXX Herausforderungskarten für YYY Eisenmünzen kaufen?";
    this.Prompts.BuyCards.it = "Acquista XXX carte sfida per le monete YYY ?";
    this.Prompts.BuyCards.xx = "";
    //
    this.Prompts.BuyAvatar    = new LangEntry();
    this.Prompts.BuyAvatar.en = "Unlock this avatar permanently for XXX coins?";
    this.Prompts.BuyAvatar.fr = "Débloquer cet avatar pour XXX pièces?";
    this.Prompts.BuyAvatar.pt = "Desbloquear este avatar permanentemente por XXX moedas?";
    this.Prompts.BuyAvatar.es = "¿Desbloquear este avatar de forma permanente por XXX monedas?";
    this.Prompts.BuyAvatar.de = "Diesen Avatar dauerhaft für XXX Eisenmünzen freischalten?";
    this.Prompts.BuyAvatar.it = "Sblocca questo avatar in modo permanente per le monete XXX ?";
    this.Prompts.BuyAvatar.xx = "";
    //
    this.Prompts.LoadAccount    = new LangEntry();
    this.Prompts.LoadAccount.en = "Load this game account?";
    this.Prompts.LoadAccount.fr = "Charger ce compte de jeu?";
    this.Prompts.LoadAccount.pt = "Carregar esta conta do jogo?";
    this.Prompts.LoadAccount.es = "Cargar esta cuenta de juego?";
    this.Prompts.LoadAccount.de = "Dieses Spielkonto laden?";
    this.Prompts.LoadAccount.it = "Carica questo account di gioco?";
    this.Prompts.LoadAccount.xx = "";
    //
    this.Prompts.ResumeBattle    = new LangEntry();
    this.Prompts.ResumeBattle.en = "You were disconnected from a battle in progress. Would you like to resume this battle?";
    this.Prompts.ResumeBattle.fr = "Vous avez récemment perdu la connexion lors d'une bataille. Reprendre la bataille?";
    this.Prompts.ResumeBattle.pt = "Você foi desconectado de uma partida em andamento. Deseja retomar esta partida.";
    this.Prompts.ResumeBattle.es = "Estabas desconectado de una batalla en progreso. ¿Te gustaría reanudar esta batalla?";
    this.Prompts.ResumeBattle.de = "Sie wurden von einem laufenden Kampf getrennt. Möchten Sie diesen Kampf fortsetzen?";
    this.Prompts.ResumeBattle.it = "Sei stato disconnesso da una battaglia in corso. Ti piacerebbe riprendere questa battaglia?";
    this.Prompts.ResumeBattle.xx = "";
    //
    this.Prompts.CompletePurchase    = new LangEntry();
    this.Prompts.CompletePurchase.en = "Once your purchase is completed, tap the VERIFY button.";
    this.Prompts.CompletePurchase.fr = "Une fois votre achat finalisé, appuyer sur VÉRIFIER";
    this.Prompts.CompletePurchase.pt = "Quando a compra for concluída, toque no botão VERIFICAR.";
    this.Prompts.CompletePurchase.es = "Una vez que se complete su compra, toque el botón VERIFICAR.";
    this.Prompts.CompletePurchase.de = "Sobald Ihr Kauf abgeschlossen ist, tippen Sie auf die Schaltfläche ÜBERPRÜFEN.";
    this.Prompts.CompletePurchase.it = "Una volta completato l'acquisto, tocca il pulsante VERIFICA.";
    this.Prompts.CompletePurchase.xx = "";
    //
    this.Prompts.PurchaseNotFound    = new LangEntry();
    this.Prompts.PurchaseNotFound.en = "Cannot locate your purchase. It may take a few moments for your purchase to appear. Please try again.";
    this.Prompts.PurchaseNotFound.fr = "Impossible de trouver votre achat. Veuillez réessayer dans quelques instants.";
    this.Prompts.PurchaseNotFound.pt = "Não foi possível localizar sua compra. Pode demorar alguns instantes para a sua compra aparecer. Por favor, tente novamente.";
    this.Prompts.PurchaseNotFound.es = "No se puede localizar su compra. Es posible que su compra tarde unos minutos en aparecer. Inténtalo de nuevo.\n";
    this.Prompts.PurchaseNotFound.de = "Kann Ihren Kauf nicht finden. Es kann einige Momente dauern, bis Ihr Kauf angezeigt wird. Bitte versuche es erneut.";
    this.Prompts.PurchaseNotFound.it = "Impossibile trovare il tuo acquisto. Potrebbero essere necessari alcuni momenti prima che il tuo acquisto appaia. Per favore riprova.";
    this.Prompts.PurchaseNotFound.xx = "";
    //
    this.Prompts.PurchaseCompleted    = new LangEntry();
    this.Prompts.PurchaseCompleted.en = "Purchase completed! Coins have been added to your account.";
    this.Prompts.PurchaseCompleted.fr = "Achat complété! Les pièces ont été ajoutées à votre compte.";
    this.Prompts.PurchaseCompleted.pt = "Compra concluída! Moedas foram adicionadas à sua conta.";
    this.Prompts.PurchaseCompleted.es = "Compra completada! Se han agregado monedas a su cuenta.";
    this.Prompts.PurchaseCompleted.de = "Kauf abgeschlossen! Ihrem Konto wurden Münzen hinzugefügt.";
    this.Prompts.PurchaseCompleted.it = "Acquisto completato! Le monete sono state aggiunte al tuo account.";
    this.Prompts.PurchaseCompleted.xx = "";
    //
    this.Prompts.ContactSupport    = new LangEntry();
    this.Prompts.ContactSupport.en = "For customer support or any other inquiry, contact us by email at support@hexdomin.io";
    this.Prompts.ContactSupport.fr = "Pour le support technique en français ou tout autre question, veuillez nous contacter par email à support@hexdomin.io";
    this.Prompts.ContactSupport.pt = "Para suporte ao cliente ou qualquer outra pergunta, entre em contato conosco pelo e-mail support@hexdomin.io";
    this.Prompts.ContactSupport.es = "Para atención al cliente o cualquier otra consulta, contáctenos por correo electrónico a support@hexdomin.io";
    this.Prompts.ContactSupport.de = "Für Kundensupport oder andere Anfragen kontaktieren Sie uns per E-Mail unter support@hexdomin.io";
    this.Prompts.ContactSupport.it = "Per l'assistenza clienti o qualsiasi altra richiesta, contattaci via e-mail all'indirizzo support@hexdomin.io";
    this.Prompts.ContactSupport.xx = "";
    //
    this.Prompts.QuitBattle    = new LangEntry();
    this.Prompts.QuitBattle.en = "Quit Battle?";
    this.Prompts.QuitBattle.fr = "Quitter?";
    this.Prompts.QuitBattle.pt = "Sair?";
    this.Prompts.QuitBattle.es = "¿Salir?";
    this.Prompts.QuitBattle.de = "Verlassen?";
    this.Prompts.QuitBattle.it = "Abbandonare?";
    this.Prompts.QuitBattle.xx = "";
    //
    this.Prompts.PlayWithChallenge1    = new LangEntry();
    this.Prompts.PlayWithChallenge1.en = "Play with a challenge card";
    this.Prompts.PlayWithChallenge1.fr = "Jouer avec une carte défi";
    this.Prompts.PlayWithChallenge1.pt = "Jogue com uma carta de desafio";
    this.Prompts.PlayWithChallenge1.es = "Jogue com uma carta de desafío";
    this.Prompts.PlayWithChallenge1.de = "Spiele mit einer Herausforderung";
    this.Prompts.PlayWithChallenge1.it = "Gioca con una carta sfida";
    this.Prompts.PlayWithChallenge1.xx = "";
    //
    this.Prompts.PlayWithChallenge2    = new LangEntry();
    this.Prompts.PlayWithChallenge2.en = "Achieve your challenge goal and earn an advantage during battle";
    this.Prompts.PlayWithChallenge2.fr = "Réussissez vore défi et obtenez un avantage lors de la bataille";
    this.Prompts.PlayWithChallenge2.pt = "Atinja seu objetivo e ganhe uma vantagem durante a batalha";
    this.Prompts.PlayWithChallenge2.es = "Alcanza tu objetivo y obtén una ventaja durante el partido";
    this.Prompts.PlayWithChallenge2.de = "Erreiche dein Herausforderung Ziel und verdiene dir einen Vorteil im Kampf";
    this.Prompts.PlayWithChallenge2.it = "Raggiungi il tuo obiettivo di sfida e guadagna un vantaggio durante la battaglia";
    this.Prompts.PlayWithChallenge2.xx = "";
    //
    this.Prompts.PlayWithNoChallenge1    = new LangEntry();
    this.Prompts.PlayWithNoChallenge1.en = "Play without a challenge card";
    this.Prompts.PlayWithNoChallenge1.fr = "Jouer sans carte défi";
    this.Prompts.PlayWithNoChallenge1.pt = "Jogue sem uma carta de desafio";
    this.Prompts.PlayWithNoChallenge1.es = "Juega sin una carta de desafío";
    this.Prompts.PlayWithNoChallenge1.de = "Spielen Sie ohne Herausforderung";
    this.Prompts.PlayWithNoChallenge1.it = "Gioca senza una carta sfida";
    this.Prompts.PlayWithNoChallenge1.xx = "";
    //
    this.Prompts.PlayWithNoChallenge2    = new LangEntry();
    this.Prompts.PlayWithNoChallenge2.en = "Jump into Battle!";
    this.Prompts.PlayWithNoChallenge2.fr = "Sautez dans l'action!";
    this.Prompts.PlayWithNoChallenge2.pt = "Ir para a batalha!";
    this.Prompts.PlayWithNoChallenge2.es = "¡Ve a la batalla! ";
    this.Prompts.PlayWithNoChallenge2.de = "Mach mit beim Kampf!";
    this.Prompts.PlayWithNoChallenge2.it = "Vai in battaglia!";
    this.Prompts.PlayWithNoChallenge2.xx = "";
    //
    this.Prompts.BuyCoins    = new LangEntry();
    this.Prompts.BuyCoins.en = "Buy XXX iron coins";
    this.Prompts.BuyCoins.fr = "Acheter XXX pièces de fer";
    this.Prompts.BuyCoins.pt = "Comprar XXX moedas de ferro";
    this.Prompts.BuyCoins.es = "Comprar XXX monedas de hierro";
    this.Prompts.BuyCoins.de = "Kaufen Sie XXX Eisenmünzen";
    this.Prompts.BuyCoins.it = "Compra XXX pezzi di ferro";
    this.Prompts.BuyCoins.xx = "";
    //
    this.Prompts.WatchVideo    = new LangEntry();
    this.Prompts.WatchVideo.en = "Watch a video and earn XXX iron coins?";
    this.Prompts.WatchVideo.fr = "Regarder une vidéo et encaisser XXX pièces de fer?";
    this.Prompts.WatchVideo.pt = "Assista ao vídeo e ganhe XXX moedas de ferro?";
    this.Prompts.WatchVideo.es = "¿Mira el video y gana XXX monedas de hierro?";
    this.Prompts.WatchVideo.de = "Video ansehen und XXX Eisenmünzen verdienen?";
    this.Prompts.WatchVideo.it = "Guarda un video e guadagna XXX monete di ferro?";
    this.Prompts.WatchVideo.xx = "";
    //===============================>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>


    //===============================>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>
    // Errors
    this.Errors = {};
    this.Errors.NameTooShort     = new LangEntry();
    this.Errors.NameTooShort.en  = "Minimum 3 characters";
    this.Errors.NameTooShort.fr  = "3 caractères minimum";
    this.Errors.NameTooShort.pt  = "Mínimo de 3 caracteres";
    this.Errors.NameTooShort.es  = "Mínimo 3 caracteres";
    this.Errors.NameTooShort.de  = "Mindestens 3 Zeichen";
    this.Errors.NameTooShort.it  = "Minimo 3 caratteri";
    this.Errors.NameTooShort.xx  = "";
    //
    this.Errors.NameTooLong     = new LangEntry();
    this.Errors.NameTooLong.en  = "Maximum 12 characters";
    this.Errors.NameTooLong.fr  = "Maximum 12 caractères";
    this.Errors.NameTooLong.pt  = "Máximo de 12 caracteres";
    this.Errors.NameTooLong.es  = "Máximo 12 caracteres";
    this.Errors.NameTooLong.de  = "Maximal 12 Zeichen";
    this.Errors.NameTooLong.it  = "Massimo 12 caratteri";
    this.Errors.NameTooLong.xx  = "";
    //
    this.Errors.Less6H    = new LangEntry();
    this.Errors.Less6H.en = "You may only change your name once every 6 hours.";
    this.Errors.Less6H.fr = "Il n'est possible de changer de nom qu'une fois par tranche de 6 heures.";
    this.Errors.Less6H.pt = "Você só pode mudar seu nome a cada 6 horas.";
    this.Errors.Less6H.es = "Solo puede cambiar su nombre una vez cada 6 horas.";
    this.Errors.Less6H.de = "Sie dürfen Ihren Namen nur einmal alle 6 Stunden ändern.";
    this.Errors.Less6H.it = "Puoi cambiare il tuo nome solo una volta ogni 6 ore.";
    this.Errors.Less6H.xx = "";
    //
    this.Errors.NameTaken    = new LangEntry();
    this.Errors.NameTaken.en = "This name is already in use.";
    this.Errors.NameTaken.fr = "Ce nom est déjà en utilisation.";
    this.Errors.NameTaken.pt = "Esse nome já está em uso.";
    this.Errors.NameTaken.es = "Este nombre ya está en uso.";
    this.Errors.NameTaken.de = "Dieser Name wird bereits verwendet.";
    this.Errors.NameTaken.it = "Questo nome è già in uso.";
    this.Errors.NameTaken.xx = "";
    //
    this.Errors.System    = new LangEntry();
    this.Errors.System.en = "Unexpected system error. Please try again.";
    this.Errors.System.fr = "Erreur système. Veuillez essayer à nouveau.";
    this.Errors.System.pt = "Erro inesperado no sistema. Por favor, tente novamente.";
    this.Errors.System.es = "Error inesperado del sistema. Por favor intente nuevamente.";
    this.Errors.System.de = "Unerwarteter Systemfehler. Bitte versuche es erneut.";
    this.Errors.System.it = "Errore di sistema imprevisto. Per favore riprova.";
    this.Errors.System.xx = "";
    //
    this.Errors.Network    = new LangEntry();
    this.Errors.Network.en = "Network Error";
    this.Errors.Network.fr = "Erreur de connexion";
    this.Errors.Network.pt = "Erro de rede";
    this.Errors.Network.es = "Error de red";
    this.Errors.Network.de = "Netzwerkfehler";
    this.Errors.Network.it = "Errore di rete";
    this.Errors.Network.xx = "";
    //
    this.Errors.UnableToConn    = new LangEntry();
    this.Errors.UnableToConn.en = "Sorry! Unable to connect to battle server. Please try again later.";
    this.Errors.UnableToConn.fr = "Désolé! Impossible de se connecter au serveur. Veuillez essayer à nouveau.";
    this.Errors.UnableToConn.pt = "Desculpe! Não foi possível conectar ao servidor. Por favor, tente novamente mais tarde.";
    this.Errors.UnableToConn.es = "Lo siento No se puede conectar al servidor de batalla. Por favor intente nuevamente más tarde.";
    this.Errors.UnableToConn.de = "Es tut uns leid! Es kann keine Verbindung zum Kampfserver hergestellt werden. Bitte versuchen Sie es später noch einmal.";
    this.Errors.UnableToConn.it = "Scusate! Impossibile connettersi al server di battaglia. Per favore riprova più tardi.";
    this.Errors.UnableToConn.xx = "";
    //
    this.Errors.ConnLost    = new LangEntry();
    this.Errors.ConnLost.en = "Sorry! Connection to battle server has been lost.";
    this.Errors.ConnLost.fr = "Désolé! La connextion avec le serveur est perdue. Veuillez essayer à nouveau.";
    this.Errors.ConnLost.pt = "Desculpe! A conexão com o servidor foi perdida. Você pode tentar se reconectar.";
    this.Errors.ConnLost.es = "Lo siento Se ha perdido la conexión al servidor de batalla. Puedes intentar reconectarte.";
    this.Errors.ConnLost.de = "Es tut uns leid! Die Verbindung zum Kampfserver wurde unterbrochen. Sie können versuchen, die Verbindung wiederherzustellen.";
    this.Errors.ConnLost.it = "Scusate! La connessione al server di battaglia è stata persa.";
    this.Errors.ConnLost.xx = "";
    //
    this.Errors.BattleLost    = new LangEntry();
    this.Errors.BattleLost.en = "Sorry! Connection to battle server has been lost. You may try to reconnect.";
    this.Errors.BattleLost.fr = "Désolé! La connextion avec le serveur est perdue. Veuillez essayer à nouveau.";
    this.Errors.BattleLost.pt = "Desculpe! A conexão com o servidor foi perdida. Você pode tentar se reconectar.";
    this.Errors.BattleLost.es = "Lo siento Se ha perdido la conexión al servidor de batalla. Puedes intentar reconectarte.";
    this.Errors.BattleLost.de = "Es tut uns leid! Die Verbindung zum Kampfserver wurde unterbrochen. Sie können versuchen, die Verbindung wiederherzustellen.";
    this.Errors.BattleLost.it = "Scusate! La connessione al server di battaglia è stata persa. Puoi provare a riconnetterti.";
    this.Errors.BattleLost.xx = "";
    //
    this.Errors.AdNotCompleted    = new LangEntry();
    this.Errors.AdNotCompleted.en = "Advertisement was not completed";
    this.Errors.AdNotCompleted.fr = "La publicité n'a pas été complétée";
    this.Errors.AdNotCompleted.pt = "O anúncio não foi concluído";
    this.Errors.AdNotCompleted.es = "El anuncio no se completó";
    this.Errors.AdNotCompleted.de = "Die Anzeige wurde nicht abgeschlossen";
    this.Errors.AdNotCompleted.it = "La pubblicità non è stata completata";
    this.Errors.AdNotCompleted.xx = "";
    //===============================>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

    
    //===============================>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>
    // Challenges
    this.Challenges = {};
    //
    this.Challenges.Type1    = new LangEntry();
    this.Challenges.Type1.en = "Match";
    this.Challenges.Type1.fr = "Assemblage";
    this.Challenges.Type1.pt = "Montagem";
    this.Challenges.Type1.es = "Montaje";
    this.Challenges.Type1.de = "Montage";
    this.Challenges.Type1.it = "Montaggio";
    this.Challenges.Type1.xx = "";
    //
    this.Challenges.Type2    = new LangEntry();
    this.Challenges.Type2.en = "Territory";
    this.Challenges.Type2.fr = "Territoire";
    this.Challenges.Type2.pt = "Território";
    this.Challenges.Type2.es = "Territorio";
    this.Challenges.Type2.de = "Gebiet";
    this.Challenges.Type2.it = "Territorio";
    this.Challenges.Type2.xx = "";
    //
    this.Challenges.Type3    = new LangEntry();
    this.Challenges.Type3.en = "Resources";
    this.Challenges.Type3.fr = "Ressources";
    this.Challenges.Type3.pt = "Recursos";
    this.Challenges.Type3.es = "Recursos";
    this.Challenges.Type3.de = "Ressourcen";
    this.Challenges.Type3.it = "Risorse";
    this.Challenges.Type3.xx = "";
    //
    this.Challenges.Type4    = new LangEntry();
    this.Challenges.Type4.en = "Ruler";
    this.Challenges.Type4.fr = "Meneur";
    this.Challenges.Type4.pt = "Líder";
    this.Challenges.Type4.es = "Líder";
    this.Challenges.Type4.de = "Anführer";
    this.Challenges.Type4.it = "Capo";
    this.Challenges.Type4.xx = "";
    //
    this.Challenges.Desc1    = new LangEntry();
    this.Challenges.Desc1.en = "Achieve a specific tile pattern";
    this.Challenges.Desc1.fr = "Réussir une disposition spécifique de tuiles";
    this.Challenges.Desc1.pt = "Atingir um padrão de posicionamento específico";
    this.Challenges.Desc1.es = "Lograr un patrón de colocación específico";
    this.Challenges.Desc1.de = "Erreichen Sie ein bestimmtes Kachelmuster";
    this.Challenges.Desc1.it = "Ottieni uno schema di tessere specifico";
    this.Challenges.Desc1.xx = "";
    //
    this.Challenges.Desc2    = new LangEntry();
    this.Challenges.Desc2.en = "Form a large enough connected territory";
    this.Challenges.Desc2.fr = "Former un territoire d'une certaine taille";
    this.Challenges.Desc2.pt = "Formar um território conectado suficientemente grande";
    this.Challenges.Desc2.es = "Formar un territorio conectado de cierto tamaño";
    this.Challenges.Desc2.de = "Bilden Sie ein ausreichend großes verbunden Gebiet";
    this.Challenges.Desc2.it = "Formare un territorio abbastanza grande collegato";
    this.Challenges.Desc2.xx = "";
    //
    this.Challenges.Desc3    = new LangEntry();
    this.Challenges.Desc3.en = "Achieve a specific resources production goal";
    this.Challenges.Desc3.fr = "Atteindre des objectifs de production";
    this.Challenges.Desc3.pt = "Atingir uma meta de produção de recursos específicos";
    this.Challenges.Desc3.es = "Lograr la meta de producir recursos específicos";
    this.Challenges.Desc3.de = "Erreichen Sie ein bestimmtes Ressourcenproduktionsziel";
    this.Challenges.Desc3.it = "Raggiungere un obiettivo di produzione di risorse specifiche";
    this.Challenges.Desc3.xx = "";
    //
    this.Challenges.Desc4    = new LangEntry();
    this.Challenges.Desc4.en = "Lead production or territory during 3 turns";
    this.Challenges.Desc4.fr = "Mener la production ou le territoire pendant 3 tours.";
    this.Challenges.Desc4.pt = "Lidere a produção ou o território por 3 turnos.";
    this.Challenges.Desc4.es = "Lidera la producción o el territorio durante 3 turnos.";
    this.Challenges.Desc4.de = "Führe die Produktion oder das Territorium für 3 Runden.";
    this.Challenges.Desc4.it = "Guida la produzione o il territorio per 3 turni.";
    this.Challenges.Desc4.xx = "";
    //
    this.Challenges.Level1    = new LangEntry();
    this.Challenges.Level1.en = "Apprentice";
    this.Challenges.Level1.fr = "Apprenti";
    this.Challenges.Level1.pt = "Aprendiz";
    this.Challenges.Level1.es = "Aprendiz";
    this.Challenges.Level1.de = "Lehrling";
    this.Challenges.Level1.it = "Apprendista";
    this.Challenges.Level1.xx = "";
    //
    this.Challenges.Level2    = new LangEntry();
    this.Challenges.Level2.en = "Master";
    this.Challenges.Level2.fr = "Maître";
    this.Challenges.Level2.pt = "Mestre";
    this.Challenges.Level2.es = "Maestro";
    this.Challenges.Level2.de = "Meister";
    this.Challenges.Level2.it = "Maestro";
    this.Challenges.Level2.xx = "";
    //
    this.Challenges.Diff1    = new LangEntry();
    this.Challenges.Diff1.en = "( easy )";
    this.Challenges.Diff1.fr = "( facile )";
    this.Challenges.Diff1.pt = "( fácil )";
    this.Challenges.Diff1.es = "( fácil )";
    this.Challenges.Diff1.de = "( einfach )";
    this.Challenges.Diff1.it = "( facile )";
    this.Challenges.Diff1.xx = "";
    //
    this.Challenges.Diff2    = new LangEntry();
    this.Challenges.Diff2.en = "( challenging )";
    this.Challenges.Diff2.fr = "( difficile )";
    this.Challenges.Diff2.pt = "( desafiador )";
    this.Challenges.Diff2.es = "( desafiante )";
    this.Challenges.Diff2.de = "( herausfordernd )";
    this.Challenges.Diff2.it = "( stimolante )";
    this.Challenges.Diff2.xx = "";
    //
    this.Challenges.Reward1    = new LangEntry();
    this.Challenges.Reward1.en = "Basic reward";
    this.Challenges.Reward1.fr = "Récompense de base";
    this.Challenges.Reward1.pt = "Recompensa básica";
    this.Challenges.Reward1.es = "Recompensa básica";
    this.Challenges.Reward1.de = "kleinere Belohnung";
    this.Challenges.Reward1.it = "Ricompensa di base";
    this.Challenges.Reward1.xx = "";
    //
    this.Challenges.Reward2    = new LangEntry();
    this.Challenges.Reward2.en = "Higher reward";
    this.Challenges.Reward2.fr = "Récompense élevée";
    this.Challenges.Reward2.pt = "Recompensa elevada";
    this.Challenges.Reward2.es = "Alta recompensa";
    this.Challenges.Reward2.de = "höhere Belohnung";
    this.Challenges.Reward2.it = "Ricompensa elevata";
    this.Challenges.Reward2.xx = "";
    //
    this.Challenges.Levels  = [null, this.Challenges.Level1,  this.Challenges.Level2];
    this.Challenges.Diffs   = [null, this.Challenges.Diff1,   this.Challenges.Diff2];
    this.Challenges.Rewards = [null, this.Challenges.Reward1, this.Challenges.Reward2];
    //
    //
    this.Challenges.Match     = {};
    this.Challenges.Territory = {};
    this.Challenges.Resources = {};
    this.Challenges.Ruler     = {};
    //
    this.Challenges.Match.Caption    = new LangEntry();
    this.Challenges.Match.Caption.en = "Match Challenge";
    this.Challenges.Match.Caption.fr = "Défi d'assemblage";
    this.Challenges.Match.Caption.pt = "Desafio de montagem";
    this.Challenges.Match.Caption.es = "Desafío de la asamblea";
    this.Challenges.Match.Caption.de = "Montage Herausforderung";
    this.Challenges.Match.Caption.it = "Sfida di Montaggio";
    this.Challenges.Match.Caption.xx = "";
    //
    this.Challenges.Match.Desc    = new LangEntry();
    this.Challenges.Match.Desc.en = "Match the following tile pattern";
    this.Challenges.Match.Desc.fr = "Réussir la disposition de tuiles suivante";
    this.Challenges.Match.Desc.pt = "Siga o seguinte padrão";
    this.Challenges.Match.Desc.es = "Sigue el siguiente patrón";
    this.Challenges.Match.Desc.de = "Folgen Sie dem folgenden Muster";
    this.Challenges.Match.Desc.it = "Segui il seguente schema";
    this.Challenges.Match.Desc.xx = "";
    //
    this.Challenges.Match.Reward    = new LangEntry();
    this.Challenges.Match.Reward.en = "Resource production is increased for each tile inside the pattern (except hammer tiles)";
    this.Challenges.Match.Reward.fr = "La production de ressources est augmentée sur chaque tuile de la disposition (à l'exception des tuiles marteau)";
    this.Challenges.Match.Reward.pt = "Os recursos serão aumentados para cada bloco dentro do padrão (exceto blocos de martelo)";
    this.Challenges.Match.Reward.es = "Los recursos se incrementarán para cada bloque dentro del estándar (excepto los bloques de martillo)";
    this.Challenges.Match.Reward.de = "Die Ressourcen werden für jeden Block innerhalb des Musters erhöht (außer Hammerplättchen).";
    this.Challenges.Match.Reward.it = "Le risorse saranno aumentate per ogni blocco all'interno dello standard (tranne i blocchi martello)";
    this.Challenges.Match.Reward.xx = "";
    //
    this.Challenges.Territory.Caption    = new LangEntry();
    this.Challenges.Territory.Caption.en = "Territory Challenge";
    this.Challenges.Territory.Caption.fr = "Défi territoire";
    this.Challenges.Territory.Caption.pt = "Desafio do território";
    this.Challenges.Territory.Caption.es = "Desafío territorial";
    this.Challenges.Territory.Caption.de = "Territoriale Herausforderung";
    this.Challenges.Territory.Caption.it = "Sfida del territorio";
    this.Challenges.Territory.Caption.xx = "";
    //
    this.Challenges.Territory.Desc    = new LangEntry();
    this.Challenges.Territory.Desc.en = "Create a connected XXX territory of size YYY";
    this.Challenges.Territory.Desc.fr = "Former un territoire XXX connecté de taille YYY";
    this.Challenges.Territory.Desc.pt = "Crie um território de XXX conectado de tamanho YYY";
    this.Challenges.Territory.Desc.es = "Crea un territorio de XXX conectado de tamaño YYY";
    this.Challenges.Territory.Desc.de = "Erstellen Sie ein verbundenes XXXgebiet der Größe YYY";
    this.Challenges.Territory.Desc.it = "Crea un territorio XXX collegato di dimensioni YYY";
    this.Challenges.Territory.Desc.xx = "";
    //
    this.Challenges.Territory.Reward    = new LangEntry();
    this.Challenges.Territory.Reward.en = ""; // empty no explanation required
    this.Challenges.Territory.Reward.fr = "";
    this.Challenges.Territory.Reward.pt = "";
    this.Challenges.Territory.Reward.es = "";
    this.Challenges.Territory.Reward.de = "";
    this.Challenges.Territory.Reward.it = "";
    this.Challenges.Territory.Reward.xx = "";
    //
    this.Challenges.Resources.Caption    = new LangEntry();
    this.Challenges.Resources.Caption.en = "Resources Challenge";
    this.Challenges.Resources.Caption.fr = "Défi ressources";
    this.Challenges.Resources.Caption.pt = "Desafio de recursos";
    this.Challenges.Resources.Caption.es = "Reto de recursos";
    this.Challenges.Resources.Caption.de = "Ressourcen Herausforderung";
    this.Challenges.Resources.Caption.it = "Sfida delle risorse";
    this.Challenges.Resources.Caption.xx = "";
    //
    this.Challenges.Resources.Desc    = new LangEntry();
    this.Challenges.Resources.Desc.en = "Reach the following resource production";
    this.Challenges.Resources.Desc.fr = "Atteindre la production suivante";
    this.Challenges.Resources.Desc.pt = "Atinja a seguinte produção de recursos";
    this.Challenges.Resources.Desc.es = "Logra la siguiente producción de recursos";
    this.Challenges.Resources.Desc.de = "Ressourcenproduktion";
    this.Challenges.Resources.Desc.it = "Raggiungi la seguente produzione di risorse";
    this.Challenges.Resources.Desc.xx = "";
    //
    this.Challenges.Resources.Reward1    = new LangEntry();
    this.Challenges.Resources.Reward1.en = "Your market value for this resource is increased";
    this.Challenges.Resources.Reward1.fr = "La valeur de vos ressources est augmentée";
    this.Challenges.Resources.Reward1.pt = "O seu valor de mercado para este recurso aumenta";
    this.Challenges.Resources.Reward1.es = "Su valor de mercado para este recurso aumenta";
    this.Challenges.Resources.Reward1.de = "Ihr Marktwert für diese Ressource wird erhöht";
    this.Challenges.Resources.Reward1.it = "Il valore di mercato per questa risorsa è aumentato";
    this.Challenges.Resources.Reward1.xx = "";
    //
    this.Challenges.Resources.Reward2    = new LangEntry();
    this.Challenges.Resources.Reward2.en = "Your market value for those resources is increased";
    this.Challenges.Resources.Reward2.fr = "La valeur de vos ressources est augmentée";
    this.Challenges.Resources.Reward2.pt = "Os seus valores de mercado para estes recursos aumentam";
    this.Challenges.Resources.Reward2.es = "Su valor de mercado para esos recursos aumenta";
    this.Challenges.Resources.Reward2.de = "Ihr Marktwert für diese Ressourcen wird erhöht";
    this.Challenges.Resources.Reward2.it = "Il tuo valore di mercato per tali risorse è aumentato";
    this.Challenges.Resources.Reward2.xx = "";
    //
    this.Challenges.Ruler.Caption    = new LangEntry();
    this.Challenges.Ruler.Caption.en = "Ruler Challenge";
    this.Challenges.Ruler.Caption.fr = "Défi Meneur";
    this.Challenges.Ruler.Caption.pt = "Desafio do líder";
    this.Challenges.Ruler.Caption.es = "Desafío del líder";
    this.Challenges.Ruler.Caption.de = "Herausforderung des Führers";
    this.Challenges.Ruler.Caption.it = "La sfida del leader";
    this.Challenges.Ruler.Caption.xx = "";
    //
    this.Challenges.Ruler.Desc1    = new LangEntry();
    this.Challenges.Ruler.Desc1.en = "Have the largest connected XXX territory among all players";
    this.Challenges.Ruler.Desc1.fr = "Former le plus grand territoire XXX connecté parmi tous les joueurs";
    this.Challenges.Ruler.Desc1.pt = "Ter o maior território XXX conectado entre todos os jogadores";
    this.Challenges.Ruler.Desc1.es = "Tener el territorio XXX conectado más grande entre todos los jugadores";
    this.Challenges.Ruler.Desc1.de = "Haben Sie das größte verbundene XXXgebiet unter allen Spielern";
    this.Challenges.Ruler.Desc1.it = "Avere il più grande territorio XXX collegato tra tutti i giocatori";
    this.Challenges.Ruler.Desc1.xx = "";
    //
    this.Challenges.Ruler.Desc2    = new LangEntry();
    this.Challenges.Ruler.Desc2.en = "Have the largest XXX production among all players";
    this.Challenges.Ruler.Desc2.fr = "Atteindre la plus grande production de XXX parmi tous les joueurs";
    this.Challenges.Ruler.Desc2.pt = "Tenha a maior produção de XXX entre todos os jogadores";
    this.Challenges.Ruler.Desc2.es = "Tener la mayor producción de XXX entre todos los jugadores.";
    this.Challenges.Ruler.Desc2.de = "Haben Sie die größte XXXproduktion unter allen Spielern";
    this.Challenges.Ruler.Desc2.it = "Avere la più grande produzione XXX tra tutti i giocatori";
    this.Challenges.Ruler.Desc2.xx = "";
    //
    this.Challenges.Ruler.Desc3    = new LangEntry();
    this.Challenges.Ruler.Desc3.en = "Have the largest connected XXX territory and largest YYY production among all players";
    this.Challenges.Ruler.Desc3.fr = "Former le plus grand territoire XXX connecté et atteindre la plus grande production de YYY parmi tous les joueurs";
    this.Challenges.Ruler.Desc3.pt = "Ter o maior território XXX conectado e maior produção de YYY entre todos os jogadores";
    this.Challenges.Ruler.Desc3.es = "Tener el mayor territorio XXX conectado y la mayor producción de YYY entre todos los jugadores";
    this.Challenges.Ruler.Desc3.de = "Haben Sie das größte verbundene XXXgebiet und YYYproduktion unter allen Spielern";
    this.Challenges.Ruler.Desc3.it = "Avere il più grande territorio XXX collegato e la più grande produzione YYY tra tutti i giocatori";
    this.Challenges.Ruler.Desc3.xx = "";
    //
    this.Challenges.Ruler.Reward1    = new LangEntry();
    this.Challenges.Ruler.Reward1.en = "Awarded after finishing #1 during 3 turns";
    this.Challenges.Ruler.Reward1.fr = "Remis après avoir terminé #1 durant tours";
    this.Challenges.Ruler.Reward1.pt = "Atribuído após terminar em 1º lugar durante 3 turnos";
    this.Challenges.Ruler.Reward1.es = "Otorgado después de terminar #1 por 3 turnos";
    this.Challenges.Ruler.Reward1.de = "Verliehen nach Platz #1 in 3 Runden";
    this.Challenges.Ruler.Reward1.it = "Premiato dopo aver terminato il #1 durante 3 turni";
    this.Challenges.Ruler.Reward1.xx = "";
    //
    this.Challenges.Ruler.Reward2    = new LangEntry();
    this.Challenges.Ruler.Reward2.en = "Awarded after finishing #1 for both goals during 3 turns";
    this.Challenges.Ruler.Reward2.fr = "Remis après avoir terminé #1 pour les 2 objectifs durant 3 tours";
    this.Challenges.Ruler.Reward2.pt = "Atribuído após terminar em 1º lugar em ambos os objetivos durante 3 turnos";
    this.Challenges.Ruler.Reward2.es = "Otorgado después de terminar primero en ambos objetivos por 3 rondas";
    this.Challenges.Ruler.Reward2.de = "Verliehen nach dem #1 Platz in beiden Zielen für 3 Runden";
    this.Challenges.Ruler.Reward2.it = "Ottenuto dopo aver terminato il #1 per entrambi i goal durante 3 turni";
    this.Challenges.Ruler.Reward2.xx = "";
    //===============================>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>


    //===============================>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>
    // Buttons
    this.Buttons = {};
    /*
    this.Buttons.NewGame    = new LangEntry();
    this.Buttons.NewGame.en = "New Game";
    this.Buttons.NewGame.fr = "Nouvelle partie";
    this.Buttons.NewGame.pt = "Novo jogo";
    this.Buttons.NewGame.es = "Nuevo juego";
    this.Buttons.NewGame.de = "Neues Spiel";
    this.Buttons.NewGame.it = "Nuovo gioco";
    this.Buttons.NewGame.xx = "";
     */
    //
    this.Buttons.NewGame    = new LangEntry();
    this.Buttons.NewGame.en = "Play Tutorial";
    this.Buttons.NewGame.fr = "Jouer le tutoriel";
    this.Buttons.NewGame.pt = "Jogue o tutorial";
    this.Buttons.NewGame.es = "Juega el tutorial";
    this.Buttons.NewGame.de = "Spielen Sie das Tutorial";
    this.Buttons.NewGame.it = "Gioca al tutorial";
    this.Buttons.NewGame.xx = "";
    //
    this.Buttons.LoadGame    = new LangEntry();
    this.Buttons.LoadGame.en = "Load existing game account";
    this.Buttons.LoadGame.fr = "Charger un compte de jeu existant";
    this.Buttons.LoadGame.pt = "Carregar uma conta de jogo existente";
    this.Buttons.LoadGame.es = "Cargar cuenta de juego existente";
    this.Buttons.LoadGame.de = "Laden Sie das vorhandene Spielkonto";
    this.Buttons.LoadGame.it = "Carica l'account di gioco esistente";
    this.Buttons.LoadGame.xx = "";
    //
    this.Buttons.Battle    = new LangEntry();
    this.Buttons.Battle.en = "Battle";
    this.Buttons.Battle.fr = "Bataille";
    this.Buttons.Battle.pt = "Batalha";
    this.Buttons.Battle.es = "Batalla";
    this.Buttons.Battle.de = "Kampf";
    this.Buttons.Battle.it = "Battaglia";
    this.Buttons.Battle.xx = "";
    //
    this.Buttons.Practice    = new LangEntry();
    this.Buttons.Practice.en = "Practice";
    this.Buttons.Practice.fr = "Pratique";
    this.Buttons.Practice.pt = "Treino";
    this.Buttons.Practice.es = "Práctica";
    this.Buttons.Practice.de = "Trainieren";
    this.Buttons.Practice.it = "Pratica";
    this.Buttons.Practice.xx = "";
    //
    this.Buttons.Done    = new LangEntry();
    this.Buttons.Done.en = "Done";
    this.Buttons.Done.fr = "Terminé";
    this.Buttons.Done.pt = "Feito";
    this.Buttons.Done.es = "Hecho";
    this.Buttons.Done.de = "Erledigt";
    this.Buttons.Done.it = "Fatto";
    this.Buttons.Done.xx = "";
    //
    this.Buttons.Buy1    = new LangEntry();
    this.Buttons.Buy1.en = "1 card";
    this.Buttons.Buy1.fr = "1 carte";
    this.Buttons.Buy1.pt = "1 carta";
    this.Buttons.Buy1.es = "1 carta";
    this.Buttons.Buy1.de = "1 Karte";
    this.Buttons.Buy1.it = "1 carta";
    this.Buttons.Buy1.xx = "";
    //
    this.Buttons.Buy5    = new LangEntry();
    this.Buttons.Buy5.en = "5 cards";
    this.Buttons.Buy5.fr = "5 cartes";
    this.Buttons.Buy5.pt = "5 cartas";
    this.Buttons.Buy5.es = "5 cartas";
    this.Buttons.Buy5.de = "5 Karten";
    this.Buttons.Buy5.it = "5 carte";
    this.Buttons.Buy5.xx = "";
    //
    this.Buttons.Buy10    = new LangEntry();
    this.Buttons.Buy10.en = "10 cards";
    this.Buttons.Buy10.fr = "10 cartes";
    this.Buttons.Buy10.pt = "10 cartas";
    this.Buttons.Buy10.es = "10 cartas";
    this.Buttons.Buy10.de = "10 Karten";
    this.Buttons.Buy10.it = "10 carte";
    this.Buttons.Buy10.xx = "";
    //
    this.Buttons.BuyCards    = new LangEntry();
    this.Buttons.BuyCards.en = "Buy cards";
    this.Buttons.BuyCards.fr = "Acheter des cartes";
    this.Buttons.BuyCards.pt = "Comprar cartas";
    this.Buttons.BuyCards.es = "Comprar cartas";
    this.Buttons.BuyCards.de = "Karten kaufen";
    this.Buttons.BuyCards.it = "Acquista le carte";
    this.Buttons.BuyCards.xx = "";
    //
    this.Buttons.BuyAvatars    = new LangEntry();
    this.Buttons.BuyAvatars.en = "Premium Avatars";
    this.Buttons.BuyAvatars.fr = "Avatars premium";
    this.Buttons.BuyAvatars.pt = "Avatares premium";
    this.Buttons.BuyAvatars.es = "Avatares premium";
    this.Buttons.BuyAvatars.de = "Avatare Premium";
    this.Buttons.BuyAvatars.it = "Avatar premium";
    this.Buttons.BuyAvatars.xx = "";
    //
    this.Buttons.Skip    = new LangEntry();
    this.Buttons.Skip.en = "Skip";
    this.Buttons.Skip.fr = "Procéder";
    this.Buttons.Skip.pt = "Pular";
    this.Buttons.Skip.es = "Omitir";
    this.Buttons.Skip.de = "Überspringen";
    this.Buttons.Skip.it = "Salta";
    this.Buttons.Skip.xx = "";
    //
    this.Buttons.Resume    = new LangEntry();
    this.Buttons.Resume.en = "Resume";
    this.Buttons.Resume.fr = "Continuer";
    this.Buttons.Resume.pt = "Retomar";
    this.Buttons.Resume.es = "Reanudar";
    this.Buttons.Resume.de = "Fortsetzen";
    this.Buttons.Resume.it = "Continuare";
    this.Buttons.Resume.xx = "";
    //
    this.Buttons.Quit    = new LangEntry();
    this.Buttons.Quit.en = "Quit";
    this.Buttons.Quit.fr = "Quitter";
    this.Buttons.Quit.pt = "Sair";
    this.Buttons.Quit.es = "Salir";
    this.Buttons.Quit.de = "Verlassen";
    this.Buttons.Quit.it = "Smettere";
    this.Buttons.Quit.xx = "";
    //
    this.Buttons.MainMenu    = new LangEntry();
    this.Buttons.MainMenu.en = "Main Menu";
    this.Buttons.MainMenu.fr = "Menu principal";
    this.Buttons.MainMenu.pt = "Menu principal";
    this.Buttons.MainMenu.es = "Menú principal";
    this.Buttons.MainMenu.de = "Hauptmenü";
    this.Buttons.MainMenu.it = "Menu principale";
    this.Buttons.MainMenu.xx = "";
    //
    this.Buttons.Reconnect    = new LangEntry();
    this.Buttons.Reconnect.en = "Reconnect";
    this.Buttons.Reconnect.fr = "Reconnecter";
    this.Buttons.Reconnect.pt = "Reconectar";
    this.Buttons.Reconnect.es = "Volver a conectar";
    this.Buttons.Reconnect.de = "Verbindung";
    this.Buttons.Reconnect.it = "Eiconnessione";
    this.Buttons.Reconnect.xx = "";
    //
    this.Buttons.Verify    = new LangEntry();
    this.Buttons.Verify.en = "VERIFY";
    this.Buttons.Verify.fr = "VÉRIFIER";
    this.Buttons.Verify.pt = "VERIFICAR";
    this.Buttons.Verify.es = "VERIFICAR";
    this.Buttons.Verify.de = "ÜBERPRÜFEN";
    this.Buttons.Verify.it = "VERIFICARE";
    this.Buttons.Verify.xx = "";
    //
    this.Buttons.SkipTutorial    = new LangEntry();
    this.Buttons.SkipTutorial.en = "Skip tutorial";
    this.Buttons.SkipTutorial.fr = "Fermer le tutorial";
    this.Buttons.SkipTutorial.pt = "Pular tutorial";
    this.Buttons.SkipTutorial.es = "Saltar tutorial";
    this.Buttons.SkipTutorial.de = "Lernprogramm überspringen";
    this.Buttons.SkipTutorial.it = "Salta il tutorial";
    this.Buttons.SkipTutorial.xx = "";
    //
    this.Buttons.Continue    = new LangEntry();
    this.Buttons.Continue.en = "Continue";
    this.Buttons.Continue.fr = "Continuer";
    this.Buttons.Continue.pt = "Continuar";
    this.Buttons.Continue.es = "Seguir";
    this.Buttons.Continue.de = "Fortsetzen";
    this.Buttons.Continue.it = "Continua";
    this.Buttons.Continue.xx = "";
    //
    this.Buttons.PlayTutorial    = new LangEntry();
    this.Buttons.PlayTutorial.en = "Play Tutorial";
    this.Buttons.PlayTutorial.fr = "Rejouer le tutoriel";
    this.Buttons.PlayTutorial.pt = "Repita o tutorial";
    this.Buttons.PlayTutorial.es = "Reproduce el tutorial";
    this.Buttons.PlayTutorial.de = "Tutorial spielen";
    this.Buttons.PlayTutorial.it = "Gioca a Tutorial";
    this.Buttons.PlayTutorial.xx = "";
    //
    this.Buttons.OfficialRules    = new LangEntry();
    this.Buttons.OfficialRules.en = "Official game rules";
    this.Buttons.OfficialRules.fr = "Règles du jeu";
    this.Buttons.OfficialRules.pt = "Regras do jogo";
    this.Buttons.OfficialRules.es = "Reglas del juego";
    this.Buttons.OfficialRules.de = "Spielregeln";
    this.Buttons.OfficialRules.it = "Regole di gioco ufficiali";
    this.Buttons.OfficialRules.xx = "";
    //
    this.Buttons.ContinuePractice    = new LangEntry();
    this.Buttons.ContinuePractice.en = "Continue practice battle";
    this.Buttons.ContinuePractice.fr = "Continuer la bataille";
    this.Buttons.ContinuePractice.pt = "Continue a batalha";
    this.Buttons.ContinuePractice.es = "Continuar la batalla";
    this.Buttons.ContinuePractice.de = "Kämpfe weiter";
    this.Buttons.ContinuePractice.it = "Continua la battaglia";
    this.Buttons.ContinuePractice.xx = "";
    //
    this.Buttons.ViewTileset    = new LangEntry();
    this.Buttons.ViewTileset.en = "View all game pieces";
    this.Buttons.ViewTileset.fr = "Voir toutes les pièces du jeu";
    this.Buttons.ViewTileset.pt = "Ver todas as peças do jogo";
    this.Buttons.ViewTileset.es = "Ver todas las piezas del juego";
    this.Buttons.ViewTileset.de = "Alle Spielsteine anzeigen";
    this.Buttons.ViewTileset.it = "Visualizza tutti i pezzi di gioco";
    this.Buttons.ViewTileset.xx = "";
    //
    this.Buttons.Connect    = new LangEntry();
    this.Buttons.Connect.en = "Connect";
    this.Buttons.Connect.fr = "Connexion";
    this.Buttons.Connect.pt = "Conecte-se";
    this.Buttons.Connect.es = "Iniciar sesión";
    this.Buttons.Connect.de = "Verbindung";
    this.Buttons.Connect.it = "Registrati";
    this.Buttons.Connect.xx = "";
    //===============================>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>
    

    let id;
    //===============================>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>
    // Tutorial
    this.Tutorial = [];
    //
    id = "boardgame";
    this.Tutorial[id]    = new LangEntry();
    this.Tutorial[id].en = "HexDomin.io is a 4-players strategy board game played in 9 turns. The player with the most gold wins.";
    this.Tutorial[id].fr = "HexDomin.io est un jeu de plateau pour 4 joueurs se déroulant sur 9 tours. Le joueur terminant avec le plus d'or l'emporte.";
    this.Tutorial[id].pt = "HexDomin.io é um jogo estratégico de tabuleiro que se joga entre 4 jogadores e dura 9 turnos. O jogador com mais ouro no fim dos 9 turnos ganha a partida. ";
    this.Tutorial[id].es = "HexDomin.io es un juego estratégico que se juega entre 4 jugadores y dura 9 turnos. El jugador con más oro al final gana el juego.";
    this.Tutorial[id].de = "HexDomin.io ist ein 4-Spieler Strategie Brettspiel, das in 9 Runden gespielt wird. Der Spieler mit dem meisten Gold gewinnt.";
    this.Tutorial[id].it = "HexDomin.io è un gioco da tavolo per 4 giocatori che si svolge in 9 round. Il giocatore che termina con il maggior numero di oro vince.";
    this.Tutorial[id].xx = "";
    //
    id = "begincastle";
    this.Tutorial[id]    = new LangEntry();
    this.Tutorial[id].en = "This is your game board. You begin with a castle.";
    this.Tutorial[id].fr = "Voici votre plateau de jeu. Vous débutez avec un château.";
    this.Tutorial[id].pt = "Esse é o seu tabuleiro de jogo. Você começa com um castelo.";
    this.Tutorial[id].es = "Este es tu tablero de juego. Empiezas con un castillo.";
    this.Tutorial[id].de = "Dies ist dein Spielbrett. Sie beginnen mit einer Burg.";
    this.Tutorial[id].it = "Ecco il tuo tabellone di gioco. Inizia con un castello.";
    this.Tutorial[id].xx = "";
    //
    id = "dominoes";
    this.Tutorial[id]    = new LangEntry();
    this.Tutorial[id].en = "Pieces are added like dominoes by matching identical terrain types.";
    this.Tutorial[id].fr = "Les pièces sont ajoutées comme des dominos en jumelant des terrains de même type.";
    this.Tutorial[id].pt = "As peças são adicionadas como dominós combinando tipos de terreno idênticos.";
    this.Tutorial[id].es = "Las piezas se agregan como fichas de dominó haciendo coincidir tipos de terreno idénticos.";
    this.Tutorial[id].de = "Teile werden wie Dominosteine hinzugefügt, indem identische Geländetypen abgeglichen werden.";
    this.Tutorial[id].it = "I pezzi vengono aggiunti come domino combinando lo stesso tipo di terra.";
    this.Tutorial[id].xx = "";
    //
    id = "resources";
    this.Tutorial[id]    = new LangEntry();
    this.Tutorial[id].en = "Pieces with resources earn you gold. Each resource has a market value.";
    this.Tutorial[id].fr = "Les pièces avec des ressources rapportent de l'or. Chaque ressource à une valeur de marché.";
    this.Tutorial[id].pt = "Peças com recursos trazem ouro. Cada recurso tem um valor de mercado.";
    this.Tutorial[id].es = "Las piezas con recursos traen oro. Cada recurso tiene un valor de mercado.";
    this.Tutorial[id].de = "Spielsteine mit Ressourcen bringen dir Gold. Jede Ressource hat einen Marktwert.";
    this.Tutorial[id].it = "Pezzi con risorse ti fanno guadagnare oro. Ogni risorsa ha un valore di mercato.";
    this.Tutorial[id].xx = "";
    //
    id = "eachturn";
    this.Tutorial[id]    = new LangEntry();
    this.Tutorial[id].en = "Each turn, 4 game pieces are drawn : one for each player. A bid takes place to determine which player will get which piece.";
    this.Tutorial[id].fr = "À chaque tour, 4 pièces sont pigées au hasard: une pour chaque joueur. Une enchère a lieu pour répartir les pièces disponibles.";
    this.Tutorial[id].pt = "Em cada turno, os jogadores tem a escolha entre 4 peças. Os jogadores devem fazer um lance na peça de sua escolha. O melhor lance leva a peça. ";
    this.Tutorial[id].es = "Cada turno, se dibujan 4 piezas de juego: una para cada jugador. Se realiza una oferta para determinar qué jugador obtendrá qué pieza.";
    this.Tutorial[id].de = "In jeder Runde werden 4 Spielsteine ​​gezogen: einer für jeden Spieler. Es findet ein Gebot statt, um zu bestimmen, welcher Spieler welches Stück erhält.";
    this.Tutorial[id].it = "Ad ogni turno vengono pescate 4 pedine: una per ogni giocatore. Viene effettuata una offerta per determinare quale giocatore riceverà quale pezzo.";
    this.Tutorial[id].xx = "";
    //
    id = "choice1";
    this.Tutorial[id]    = new LangEntry();
    this.Tutorial[id].en = "Begin by setting your favorite piece (first choice).";
    this.Tutorial[id].fr = "Chosissez votre pièce préférée (1er choix).";
    this.Tutorial[id].pt = "Comece escolhendo a sua peça predileta (primeira escolha).";
    this.Tutorial[id].es = "Comience eligiendo su pieza favorita (primera opción).";
    this.Tutorial[id].de = "Beginnen Sie mit der Einstellung Ihres Lieblingsstücks (erste Wahl).";
    this.Tutorial[id].it = "Inizia impostando il tuo pezzo preferito (prima scelta).";
    this.Tutorial[id].xx = "";
    //
    id = "choice2";
    this.Tutorial[id]    = new LangEntry();
    this.Tutorial[id].en = "In case you don't get your first choice, set your second favorite piece (second choice).";
    this.Tutorial[id].fr = "Il se peut que vous n'obteniez pas votre 1er choix. Choisissez donc un 2e pièce.";
    this.Tutorial[id].pt = "No caso que você não obtenha a sua primeira escolha, escolha a sua segunda peça predileta (segunda escolha).";
    this.Tutorial[id].es = "En caso de que no obtenga su primera opción, elija su segunda pieza favorita (segunda opción).";
    this.Tutorial[id].de = "Falls Sie nicht die erste Wahl treffen, legen Sie Ihr zweites Lieblingsstück fest (zweite Wahl).";
    this.Tutorial[id].it = "Se non ottieni la prima scelta, imposta il secondo pezzo preferito (seconda scelta).";
    this.Tutorial[id].xx = "";
    //
    id = "choice3";
    this.Tutorial[id]    = new LangEntry();
    this.Tutorial[id].en = "Set your third and fourth choices.";
    this.Tutorial[id].fr = "Choisissez vos 3e et 4e choix.";
    this.Tutorial[id].pt = "Faça a sua terceira e quarta escolha.";
    this.Tutorial[id].es = "Establezca su tercera y cuarta opción.";
    this.Tutorial[id].de = "Stellen Sie Ihre dritte und vierte Wahl ein.";
    this.Tutorial[id].it = "Imposta la tua terza e quarta scelta.";
    this.Tutorial[id].xx = "";
    //
    id = "bid1";
    this.Tutorial[id]    = new LangEntry();
    this.Tutorial[id].en = "Set a bid to get your first choice. In case 2 or more players want the same piece, the highest bid wins.";
    this.Tutorial[id].fr = "Placez une mise pour obtenir votre 1er choix. Si plusieurs joueurs veulent la même pièce, la plus haute mise l'emporte.";
    this.Tutorial[id].pt = "Faça um lance para obter a sua primeira escolha. No caso em que 2 ou mais jogadores queiram a mesma peça, o melhor lance ganha.";
    this.Tutorial[id].es = "Establezca una oferta para obtener su primera opción. En caso de que 2 o más jugadores quieran la misma pieza, gana la apuesta más alta.";
    this.Tutorial[id].de = "Legen Sie ein Gebot fest, um Ihre erste Wahl zu treffen. Wenn 2 oder mehr Spieler dasselbe Stück wollen, gewinnt das höchste Gebot.";
    this.Tutorial[id].it = "Imposta un'offerta per ottenere la tua prima scelta. Nel caso in cui 2 o più giocatori desiderino lo stesso pezzo, vince l'offerta più alta.";
    this.Tutorial[id].xx = "";
    //
    id = "landtitles";
    this.Tutorial[id]    = new LangEntry();
    this.Tutorial[id].en = "Each player has 120 land titles for the entire game to bid on desired pieces. Bid wisely!";
    this.Tutorial[id].fr = "Chaque joueur débute la partie avec 120 titres de propriété pour miser à l'enchère.";
    this.Tutorial[id].pt = "Cada jogador recebe, no começo da partida, 120 títulos de terra para fazer lances nas peças do jogo.";
    this.Tutorial[id].es = "Cada jugador tiene 120 títulos de tierra para todo el juego para ofertar por las piezas deseadas.";
    this.Tutorial[id].de = "Jeder Spieler hat 120 Landtitel für das gesamte Spiel, um auf die gewünschten Steine ​​zu bieten.";
    this.Tutorial[id].it = "Ogni giocatore ha 120 titoli di terra per l'intero gioco, per fare offerte sui pezzi desiderati. Fai offerte sagge!";
    this.Tutorial[id].xx = "";
    //
    id = "waitbids1";
    this.Tutorial[id]    = new LangEntry();
    this.Tutorial[id].en = "Now let's wait for the other players to make their bids. You may change yours while there is time.";
    this.Tutorial[id].fr = "Maintenant, attendez que les autres joueurs placent leur mise. Vous pouvez modifier votre mise tant qu'il reste du temps.";
    this.Tutorial[id].pt = "Agora, vamos esperar os outros jogadores terminarem seus lances. Você pode mudar seu lance enquanto houver tempo.";
    this.Tutorial[id].es = "Ahora esperemos a que los otros jugadores hagan sus ofertas. Puedes cambiar la tuya mientras haya tiempo.";
    this.Tutorial[id].de = "Warten wir nun, bis die anderen Spieler ihre Gebote abgegeben haben. Sie können Ihre ändern, solange noch Zeit ist.";
    this.Tutorial[id].it = "Ora aspettiamo che gli altri giocatori facciano le loro offerte. Puoi cambiare il tuo quando c'è tempo.";
    this.Tutorial[id].xx = "";
    //
    id = "rotate";
    this.Tutorial[id]    = new LangEntry();
    this.Tutorial[id].en = "Tap on a rotation button to rotate your piece.";
    this.Tutorial[id].fr = "Appuyez sur un bouton de rotation pour faire pivoter votre pièce.";
    this.Tutorial[id].pt = "Toque em um botão de rotação para girar sua peça.";
    this.Tutorial[id].es = "Toque un botón de rotación para rotar su pieza.";
    this.Tutorial[id].de = "Tippen Sie auf eine Rotation Schaltfläche, um Ihr Spielplättchen zu drehen.";
    this.Tutorial[id].it = "Tocca un pulsante di rotazione per ruotare il pezzo.";
    this.Tutorial[id].xx = "";
    //
    id = "expand1";
    this.Tutorial[id]    = new LangEntry();
    this.Tutorial[id].en = "Tap on the game board to add your piece to your kingdom. Any piece can fit next to your castle.";
    this.Tutorial[id].fr = "Appuyez sur votre plateau de jeu pour ajouter la nouvelle pièce à votre royaume. N'importe quelle pièce peut être connectée au château.";
    this.Tutorial[id].pt = "Toque no tabuleiro de jogo para adicionar a sua peça ao seu reinado. Qualquer peça pode ser colocada do lado do castelo.";
    this.Tutorial[id].es = "Toque el tablero de juego para agregar su pieza a su reino. Cualquier pieza puede caber junto a tu castillo.";
    this.Tutorial[id].de = "Tippe auf das Spielbrett, um dein Stück deinem Königreich hinzuzufügen. Jedes Stück kann neben Ihr Schloss passen.";
    this.Tutorial[id].it = "Tocca sul tabellone per aggiungere il tuo pezzo al tuo regno. Qualsiasi pezzo può stare vicino al tuo castello.";
    this.Tutorial[id].xx = "";
    //
    id = "waitexpand1";
    this.Tutorial[id]    = new LangEntry();
    this.Tutorial[id].en = "Now let's wait for other players to place their piece. You may rotate or move your piece while there is time.";
    this.Tutorial[id].fr = "Maintenant, attendez que les autres joueurs placent leur pièce.";
    this.Tutorial[id].pt = "Agora, vamos esperar que os outros jogadores terminem de posicionar suas peças. Você pode girar ou mover sua peça enquanto ouver tempo.";
    this.Tutorial[id].es = "Ahora esperemos a que otros jugadores coloquen su pieza. Puede rotar o mover su pieza mientras haya tiempo.";
    this.Tutorial[id].de = "Warten wir nun, bis andere Spieler ihre Figur platziert haben. Sie können Ihr Stück drehen oder bewegen, solange noch Zeit ist.";
    this.Tutorial[id].it = "Ora aspettiamo che altri giocatori posizionino il loro pezzo. Puoi ruotare o spostare il tuo pezzo mentre c'è tempo.";
    this.Tutorial[id].xx = "";
    //
    id = "connections";
    this.Tutorial[id]    = new LangEntry();
    this.Tutorial[id].en = "Connecting tiles of the same terrain type earns you a +1 bonus on resource tiles.";
    this.Tutorial[id].fr = "Connecter des tuiles du même type de terrain produit un bonus de +1 sur les tuiles ressource.";
    this.Tutorial[id].pt = "Quando dois terrenos do mesmo tipo são conectados, um bonus de +1 recurso é adicionado aos terrenos que contem recursos.";
    this.Tutorial[id].es = "Conectar fichas del mismo tipo de terreno te otorga un bonificador +1 en las fichas de recursos.";
    this.Tutorial[id].de = "Wenn Sie Kacheln desselben Geländetyps verbinden, erhalten Sie einen Bonus von +1 auf Ressourcenkacheln.";
    this.Tutorial[id].it = "Il collegamento di tessere dello stesso tipo di terreno ti fa guadagnare un bonus di +1 su tessere risorsa.";
    this.Tutorial[id].xx = "";
    //
    id = "choosematching";
    this.Tutorial[id]    = new LangEntry();
    this.Tutorial[id].en = "For your first choice, choose a piece with a XXX terrain.";
    this.Tutorial[id].fr = "Pour votre 1er choix, choisissez une pièce avec un terrain de type XXX.";
    this.Tutorial[id].pt = "Para sua primeira escolha, escolha uma peça com um terreno XXX.";
    this.Tutorial[id].es = "Para su primera opción, elija una pieza con un terreno XXX.";
    this.Tutorial[id].de = "Wählen Sie für Ihre erste Wahl ein Stück mit einem XXXgelände.";
    this.Tutorial[id].it = "Per la tua prima scelta, scegli un pezzo con un terreno XXX.";
    this.Tutorial[id].xx = "";
    //
    id = "otherchoices2";
    this.Tutorial[id]    = new LangEntry();
    this.Tutorial[id].en = "Great! Set your other choices and set your bid.";
    this.Tutorial[id].fr = "Super! Faites vos autres choix et placez votre mise.";
    this.Tutorial[id].pt = "Ótimo! Faça suas outras escolhas assim que seu lance.";
    this.Tutorial[id].es = "¡Excelente! Establezca sus otras opciones y establezca su oferta.";
    this.Tutorial[id].de = "Groß! Stellen Sie Ihre anderen Entscheidungen ein und legen Sie Ihr Angebot fest.";
    this.Tutorial[id].it = "Grande! Imposta le altre opzioni e imposta la tua offerta.";
    this.Tutorial[id].xx = "";
    //
    id = "waitbids2";
    this.Tutorial[id]    = new LangEntry();
    this.Tutorial[id].en = "Now let's wait for the other players.";
    this.Tutorial[id].fr = "Maintenant, attendez que les autres joueurs placent leur mise.";
    this.Tutorial[id].pt = "Agora vamos esperar pelos outros jogadores.";
    this.Tutorial[id].es = "Ahora esperemos a los otros jugadores.";
    this.Tutorial[id].de = "Warten wir nun auf die anderen Spieler.";
    this.Tutorial[id].it = "Ora aspettiamo gli altri giocatori.";
    this.Tutorial[id].xx = "";
    //
    id = "placeadjacent";
    this.Tutorial[id]    = new LangEntry();
    this.Tutorial[id].en = "Place your new XXX tile next to your YYY resource and see the result.";
    this.Tutorial[id].fr = "Joignez votre nouvelle tuile XXX à votre ressource YYY et observez le résultat.";
    this.Tutorial[id].pt = "Coloque seu novo terreno XXX ao lado do recurso YYY e veja o resultado.";
    this.Tutorial[id].es = "Coloque su nuevo terreno XXX al lado de su recurso YYY y vea el resultado.";
    this.Tutorial[id].de = "Platzieren Sie Ihr neues XXXgelände neben Ihrer YYYressource und sehen Sie das Ergebnis.";
    this.Tutorial[id].it = "Posiziona la tua nuova tessera XXX accanto alla tua risorsa YYY e guarda il risultato.";
    this.Tutorial[id].xx = "";
    //
    id = "waitexpand2";
    this.Tutorial[id]    = new LangEntry();
    this.Tutorial[id].en = "Awesome! Now let's wait for the other players.";
    this.Tutorial[id].fr = "Génial! Maintenant, attendez que les autres joueurs placent leur pièce.";
    this.Tutorial[id].pt = "Ótimo! Agora vamos esperar pelos outros jogadores.";
    this.Tutorial[id].es = "¡Increíble! Ahora esperemos a los otros jugadores.";
    this.Tutorial[id].de = "Genial! Warten wir nun auf die anderen Spieler.";
    this.Tutorial[id].it = "Eccezionale! Ora aspettiamo gli altri giocatori.";
    this.Tutorial[id].xx = "";
    //
    id = "hammertiles";
    this.Tutorial[id]    = new LangEntry();
    this.Tutorial[id].en = "A hammer tile adds +1 on connected tiles of the same terrain type then doubles (x2) the total resources.";
    this.Tutorial[id].fr = "Un marteau ajoute +1 aux tuiles ressources connectées du même type de terrain et double (x2) le total de ressources.";
    this.Tutorial[id].pt = "Um bloco de martelo adiciona +1 a blocos conectados do mesmo tipo de terreno e dobra (x2) o total de recursos.";
    this.Tutorial[id].es = "Un mosaico de martillo agrega +1 en los mosaicos conectados del mismo tipo de terreno y luego duplica (x2) los recursos totales.";
    this.Tutorial[id].de = "Ein Hammerplättchen addiert +1 zu verbundenen Plättchen desselben Geländetyps und verdoppelt (x2) dann die Gesamtressourcen.";
    this.Tutorial[id].it = "Una tessera martello aggiunge +1 su tessere collegate dello stesso tipo di terreno, quindi raddoppia (x2) le risorse totali.";
    this.Tutorial[id].xx = "";
    //
    id = "choosehammer";
    this.Tutorial[id]    = new LangEntry();
    this.Tutorial[id].en = "Set a XXX hammer tile as your first choice.";
    this.Tutorial[id].fr = "Pour votre 1er choix, choisissez une pièce avec une tuile marteau XXX.";
    this.Tutorial[id].pt = "Selecione como primeira escolha o martelo XXX.";
    this.Tutorial[id].es = "Primero seleccione el martillo XXX.";
    this.Tutorial[id].de = "Stellen Sie einen XXXhammer als erste Wahl ein.";
    this.Tutorial[id].it = "Imposta una tessera martello XXX come prima scelta.";
    this.Tutorial[id].xx = "";
    //
    id = "otherchoices3";
    this.Tutorial[id]    = new LangEntry();
    this.Tutorial[id].en = "Perfect! Set your other choices and set your bid.";
    this.Tutorial[id].fr = "Parfait! Faites vos autres choix et placez votre mise.";
    this.Tutorial[id].pt = "Perfeito! Faça suas outras escolhas e faça sua aposta. ";
    this.Tutorial[id].es = "Perfecto! Haga sus otras elecciones y haga su apuesta.";
    this.Tutorial[id].de = "Perfekt! Treffen Sie Ihre anderen Entscheidungen und platzieren Sie Ihre Wette.";
    this.Tutorial[id].it = "Perfetto! Imposta le altre opzioni e imposta la tua offerta.";
    this.Tutorial[id].xx = "";
    //
    id = "waitbids3";
    this.Tutorial[id]    = new LangEntry();
    this.Tutorial[id].en = "Now let's hope you win your first choice.";
    this.Tutorial[id].fr = "Maintenant, attendez que les autres joueurs placent leur mise.";
    this.Tutorial[id].pt = "Agora, vamos esperar que você ganhe sua primeira escolha.";
    this.Tutorial[id].es = "Ahora esperemos que ganes tu primera opción.";
    this.Tutorial[id].de = "Hoffen wir nun, dass Sie Ihre erste Wahl gewinnen.";
    this.Tutorial[id].it = "Ora speriamo che tu vinca la tua prima scelta.";
    this.Tutorial[id].xx = "";
    //
    id = "placehammer";
    this.Tutorial[id]    = new LangEntry();
    this.Tutorial[id].en = "Place your hammer next to your resource tile and see the result.";
    this.Tutorial[id].fr = "Connectez votre nouvelle tuile marteau à votre tuile ressource et observez le résultat.";
    this.Tutorial[id].pt = "Coloque o seu martelo do lado do terreno com o recurso e veja o que acontece.";
    this.Tutorial[id].es = "Coloque su martillo al costado del terreno con su recurso y vea qué sucede.";
    this.Tutorial[id].de = "Platzieren Sie Ihren Hammer neben Ihrem Ressourcenplättchen und sehen Sie das Ergebnis.";
    this.Tutorial[id].it = "Collega la tua nuova piastrella martello alla piastrella delle risorse e osserva il risultato.";
    this.Tutorial[id].xx = "";
    //
    id = "playwithchallenge";
    this.Tutorial[id]    = new LangEntry();
    this.Tutorial[id].en = "You can choose a challenge card before a battle. Achieving your challenge goal will give you an advantage.";
    this.Tutorial[id].fr = "Vous pouvez choisir une carte défi au début d'une partie. Réussir l'objectif indiqué vous donnera un avantage.";
    this.Tutorial[id].pt = "Você pode escolher uma carta de desafio no início de uma batalha. Atinja seu objetivo e ganhe uma vantagem.";
    this.Tutorial[id].es = "Puedes elegir una carta de desafío al comienzo de una batalla. Alcanza tu objetivo y obtén una ventaja.";
    this.Tutorial[id].de = "Sie können zu Beginn eines Kampfes eine Herausforderungskarte auswählen. Wenn Sie Ihr Ziel erreichen, erhalten Sie einen Bonus.";
    this.Tutorial[id].it = "Puoi scegliere una carta sfida prima di una battaglia. Raggiungere il tuo obiettivo di sfida ti darà un vantaggio.";
    this.Tutorial[id].xx = "";
    //
    id = "challengegoal";
    this.Tutorial[id]    = new LangEntry();
    this.Tutorial[id].en = "For this challenge, your goal is to create a connected XXX territory of size YYY.";
    this.Tutorial[id].fr = "Pour ce défi, votre objectif est de constituer un territoire XXX connecté de taille YYY.";
    this.Tutorial[id].pt = "Para esse desafio, seu objetivo é criar um território XXX conectado de tamanho YYY.";
    this.Tutorial[id].es = "Para este desafío, su objetivo es crear un territorio XXX conectado de tamaño YYY.";
    this.Tutorial[id].de = "Für diese Herausforderung ist es Ihr Ziel, ein zusammenhängendes XXXgebiet der Größe YYY zu schaffen.";
    this.Tutorial[id].it = "Per questa sfida, il tuo obiettivo è creare un territorio XXX collegato di dimensioni YYY.";
    this.Tutorial[id].xx = "";
    //
    id = "challengereward";
    this.Tutorial[id]    = new LangEntry();
    this.Tutorial[id].en = "The reward is XXX gold.";
    this.Tutorial[id].fr = "La récompense est XXX pièces d'or.";
    this.Tutorial[id].pt = "A recompensa é de XXX peças de ouro.";
    this.Tutorial[id].es = "La recompensa son XXX piezas de oro.";
    this.Tutorial[id].de = "Die Belohnung sind XXX Goldstücke.";
    this.Tutorial[id].it = "La ricompensa è di XXX oro.";
    this.Tutorial[id].xx = "";
    //
    id = "challengeprogress";
    this.Tutorial[id]    = new LangEntry();
    this.Tutorial[id].en = "Your current progress is XXX / YYY.";
    this.Tutorial[id].fr = "Votre progression est de XXX / YYY.";
    this.Tutorial[id].pt = "Seu progresso atual é XXX / YYY.";
    this.Tutorial[id].es = "Tu progreso actual es XXX / YYY.";
    this.Tutorial[id].de = "Ihr aktueller Fortschritt ist XXX / YYY.";
    this.Tutorial[id].it = "I tuoi progressi attuali sono XXX / YYY.";
    this.Tutorial[id].xx = "";
    //
    id = "progressupdate";
    this.Tutorial[id]    = new LangEntry();
    this.Tutorial[id].en = "Your current challenge progress is now XXX / YYY.";
    this.Tutorial[id].fr = "Votre progression est maintenant de XXX / YYY.";
    this.Tutorial[id].pt = "Seu progresso atual agora é XXX / YYY.";
    this.Tutorial[id].es = "Tu progreso actual es ahora XXX / YYY.";
    this.Tutorial[id].de = "Ihr aktueller Fortschritt ist jetzt XXX / YYY.";
    this.Tutorial[id].it = "I tuoi progressi attuali sono ora XXX / YYY.";
    this.Tutorial[id].xx = "";
    //
    id = "challengecompleted";
    this.Tutorial[id]    = new LangEntry();
    this.Tutorial[id].en = "Your challenge is completed.";
    this.Tutorial[id].fr = "Votre défi est complété.";
    this.Tutorial[id].pt = "Seu desafio está completo";
    this.Tutorial[id].es = "Tu desafío está completo.";
    this.Tutorial[id].de = "Ihre Herausforderung ist abgeschlossen.";
    this.Tutorial[id].it = "La tua sfida è stata completata.";
    this.Tutorial[id].xx = "";
    //
    id = "peek";
    this.Tutorial[id]    = new LangEntry();
    this.Tutorial[id].en = "Press and hold over a player avatar to have a look at his kingdom.";
    this.Tutorial[id].fr = "Appuyer et maintenez l'avatar d'un adversaire pour observer son royaume.";
    this.Tutorial[id].pt = "Toque e segure na imagem de outro jogador para poder ver o reinado dele(a).";
    this.Tutorial[id].es = "Mantén presionada la imagen de otro jugador para ver su reinado.";
    this.Tutorial[id].de = "Drücken und halten Sie einen Spieler-Avatar gedrückt, um einen Blick auf sein Königreich zu werfen.";
    this.Tutorial[id].it = "Tieni premuto su un avatar del giocatore per dare un'occhiata al suo regno.";
    this.Tutorial[id].xx = "";
    //
    id = "completed";
    this.Tutorial[id]    = new LangEntry();
    this.Tutorial[id].en = "Excellent! You now know the basics of HexDomin.io";
    this.Tutorial[id].fr = "Excellent! Vous maîtrisez maintenant les bases de HexDomin.io";
    this.Tutorial[id].pt = "Excelente! Você agora conhece os princípios de base de HexDomin.io";
    this.Tutorial[id].es = "Excelente! Ahora conoce los principios básicos de HexDomin.io";
    this.Tutorial[id].de = "Ausgezeichnet! Sie kennen jetzt die Grundlagen von HexDomin.io";
    this.Tutorial[id].it = "Eccellente! Ora conosci le basi di HexDomin.io";
    this.Tutorial[id].xx = "";
    //===============================>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>


    //===============================>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>
    // Achievements
    this.Achievements = {};
    //
    this.Achievements.A10B    = new LangEntry();
    this.Achievements.A10B.en = "Play 10 multiplayer battles";
    this.Achievements.A10B.fr = "Jouer 10 batailles multijoueur";
    this.Achievements.A10B.pt = "Jogue 10 batalhas multi-jogadores";
    this.Achievements.A10B.es = "Juega 10 batallas multijugador";
    this.Achievements.A10B.de = "Spiele 10 Kämpfe";
    this.Achievements.A10B.it = "Gioca 10 battaglie multiplayer";
    this.Achievements.A10B.xx = "";
    //
    this.Achievements.A10W    = new LangEntry();
    this.Achievements.A10W.en = "Win 10 multiplayer battles";
    this.Achievements.A10W.fr = "Remporter 10 batailles multijoueur";
    this.Achievements.A10W.pt = "Ganhe 10 batalhas multi-jogadores";
    this.Achievements.A10W.es = "Gana 10 batallas multijugador";
    this.Achievements.A10W.de = "Gewinne 10 Kämpfe";
    this.Achievements.A10W.it = "Vinci 10 battaglie multiplayer";
    this.Achievements.A10W.xx = "";
    //
    this.Achievements.A100K    = new LangEntry();
    this.Achievements.A100K.en = "Earn 100,000 gold in multiplayer battle";
    this.Achievements.A100K.fr = "Encaisser 100,000 pièces d'or";
    this.Achievements.A100K.pt = "Ganhe 100.000 de ouro em batalha";
    this.Achievements.A100K.es = "Gana 100,000 de oro en batallas";
    this.Achievements.A100K.de = "Verdiene 100.000 Gold im Kampf";
    this.Achievements.A100K.it = "Guadagna 100.000 oro nella battaglia multiplayer";
    this.Achievements.A100K.xx = "";
    //
    this.Achievements.P10B    = new LangEntry();
    this.Achievements.P10B.en = "Play 10 battles";
    this.Achievements.P10B.fr = "Jouer 10 batailles";
    this.Achievements.P10B.pt = "Jogue 10 batalhas";
    this.Achievements.P10B.es = "Juega 10 batallas";
    this.Achievements.P10B.de = "Spiele 10 Kämpfe";
    this.Achievements.P10B.it = "Gioca 10 battaglie";
    this.Achievements.P10B.xx = "";
    //
    this.Achievements.P10W    = new LangEntry();
    this.Achievements.P10W.en = "Win 10 battles";
    this.Achievements.P10W.fr = "Remporter 10 batailles";
    this.Achievements.P10W.pt = "Ganhe 10 batalhas";
    this.Achievements.P10W.es = "Gana 10 batallas";
    this.Achievements.P10W.de = "Gewinne 10 Kämpfe";
    this.Achievements.P10W.it = "Vinci 10 battaglie";
    this.Achievements.P10W.xx = "";
    //
    this.Achievements.P100K    = new LangEntry();
    this.Achievements.P100K.en = "Earn 100,000 gold";
    this.Achievements.P100K.fr = "Encaisser 100,000 pièces d'or";
    this.Achievements.P100K.pt = "Ganhe 100,000 em ouro";
    this.Achievements.P100K.es = "Gana 100,000 de oro";
    this.Achievements.P100K.de = "Verdiene 100.000 Gold";
    this.Achievements.P100K.it = "Guadagna 100.000 oro";
    this.Achievements.P100K.xx = "";
    //
    this.Achievements.Progress    = new LangEntry();
    this.Achievements.Progress.en = "Achievements progress";
    this.Achievements.Progress.fr = "Accomplissements";
    this.Achievements.Progress.pt = "Progresso das realizações";
    this.Achievements.Progress.es = "Logros progresan";
    this.Achievements.Progress.de = "Erfolge machen Fortschritte";
    this.Achievements.Progress.it = "Progressi conseguiti";
    this.Achievements.Progress.xx = "";
    //===============================>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>


    //===============================>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>
    // Leagues
    this.Leagues = {};
    //
    this.Leagues.BattleRewards    = new LangEntry();
    this.Leagues.BattleRewards.en = "Battle rewards";
    this.Leagues.BattleRewards.fr = "Récompenses";
    this.Leagues.BattleRewards.pt = "Recompensas";
    this.Leagues.BattleRewards.es = "Recompensas";
    this.Leagues.BattleRewards.de = "Kampfbelohnungen";
    this.Leagues.BattleRewards.it = "Premi di battaglia";
    this.Leagues.BattleRewards.xx = "";
    //
    this.Leagues.Apprentice    = new LangEntry();
    this.Leagues.Apprentice.en = "Apprentice";
    this.Leagues.Apprentice.fr = "Apprenti";
    this.Leagues.Apprentice.pt = "Aprendiz";
    this.Leagues.Apprentice.es = "Aprendiz";
    this.Leagues.Apprentice.de = "Lehrling";
    this.Leagues.Apprentice.it = "Apprendista";
    this.Leagues.Apprentice.xx = "";
    //
    this.Leagues.Bronze    = new LangEntry();
    this.Leagues.Bronze.en = "Bronze";
    this.Leagues.Bronze.fr = "Bronze";
    this.Leagues.Bronze.pt = "Bronze";
    this.Leagues.Bronze.es = "Bronce";
    this.Leagues.Bronze.de = "Bronze";
    this.Leagues.Bronze.it = "Bronzo";
    this.Leagues.Bronze.xx = "";
    //
    this.Leagues.Silver    = new LangEntry();
    this.Leagues.Silver.en = "Silver";
    this.Leagues.Silver.fr = "Argent";
    this.Leagues.Silver.pt = "Prata";
    this.Leagues.Silver.es = "Plata";
    this.Leagues.Silver.de = "Silber";
    this.Leagues.Silver.it = "Argento";
    this.Leagues.Silver.xx = "";
    //
    this.Leagues.Gold    = new LangEntry();
    this.Leagues.Gold.en = "Gold";
    this.Leagues.Gold.fr = "Or";
    this.Leagues.Gold.pt = "Ouro";
    this.Leagues.Gold.es = "Oro";
    this.Leagues.Gold.de = "Gold";
    this.Leagues.Gold.it = "Oro";
    this.Leagues.Gold.xx = "";
    //
    this.Leagues.Master    = new LangEntry();
    this.Leagues.Master.en = "Master";
    this.Leagues.Master.fr = "Maître";
    this.Leagues.Master.pt = "Mestre";
    this.Leagues.Master.es = "Maestro";
    this.Leagues.Master.de = "Meister";
    this.Leagues.Master.it = "Maestro";
    this.Leagues.Master.xx = "";
    //
    this.Leagues.Titan    = new LangEntry();
    this.Leagues.Titan.en = "Titan";
    this.Leagues.Titan.fr = "Titan";
    this.Leagues.Titan.pt = "Titã";
    this.Leagues.Titan.es = "Titán";
    this.Leagues.Titan.de = "Titan";
    this.Leagues.Titan.it = "Titano";
    this.Leagues.Titan.xx = "";
    //
    this.Leagues.Legendary    = new LangEntry();
    this.Leagues.Legendary.en = "Legendary";
    this.Leagues.Legendary.fr = "Légende";
    this.Leagues.Legendary.pt = "Lendário";
    this.Leagues.Legendary.es = "Legendario";
    this.Leagues.Legendary.de = "Legendär";
    this.Leagues.Legendary.it = "Leggendario";
    this.Leagues.Legendary.xx = "";
    //
    this.Leagues.Names = [this.Leagues.Apprentice, this.Leagues.Bronze, this.Leagues.Silver, this.Leagues.Gold, this.Leagues.Master, this.Leagues.Titan, this.Leagues.Legendary];
    //
    this.Leagues.Promotion1    = new LangEntry();
    this.Leagues.Promotion1.en = "Congratulations!";
    this.Leagues.Promotion1.fr = "Félicitations!";
    this.Leagues.Promotion1.pt = "Parabéns!";
    this.Leagues.Promotion1.es = "¡Felicidades!";
    this.Leagues.Promotion1.de = "Herzliche Glückwünsche!";
    this.Leagues.Promotion1.it = "Congratulazioni!";
    this.Leagues.Promotion1.xx = "";
    //
    this.Leagues.Promotion2    = new LangEntry();
    this.Leagues.Promotion2.en = "You have been promoted";
    this.Leagues.Promotion2.fr = "Vous obtenez une promotion";
    this.Leagues.Promotion2.pt = "Você foi promovido";
    this.Leagues.Promotion2.es = "Usted ha sido promovido";
    this.Leagues.Promotion2.de = "Du wurdest befördert";
    this.Leagues.Promotion2.it = "Sei stato promosso";
    this.Leagues.Promotion2.xx = "";
    //
    this.Leagues.Demotion1    = new LangEntry();
    this.Leagues.Demotion1.en = "Oh no!";
    this.Leagues.Demotion1.fr = "Dommage!";
    this.Leagues.Demotion1.pt = "Ah não!";
    this.Leagues.Demotion1.es = "¡Oh no!";
    this.Leagues.Demotion1.de = "Ach nein!";
    this.Leagues.Demotion1.it = "Peccato!";
    this.Leagues.Demotion1.xx = "";
    //
    this.Leagues.Demotion2    = new LangEntry();
    this.Leagues.Demotion2.en = "You have been demoted";
    this.Leagues.Demotion2.fr = "Vous êtes rétrogradé";
    this.Leagues.Demotion2.pt = "Você foi rebaixado";
    this.Leagues.Demotion2.es = "Has sido degradado";
    this.Leagues.Demotion2.de = "Sie wurden herabgestuft";
    this.Leagues.Demotion2.it = "Sei stato retrocesso";
    this.Leagues.Demotion2.xx = "";
    //===============================>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>


}; // DefineEntries


//> GameLang.ResetEntries
GameLang.prototype.ResetEntries = function() {

    let c = this.Entries.length;
    for (let i=0; i<c; i++) {
        let entry = this.Entries[i];
        switch (this.Current) {
            case "en" : entry.text = entry.en; break;
            case "fr" : entry.text = entry.fr; break;
            case "pt" : entry.text = entry.pt; break;
            case "es" : entry.text = entry.es; break;
            case "de" : entry.text = entry.de; break;
            case "it" : entry.text = entry.it; break;
        }
    }

};


//> LangEntry constructor
function LangEntry () {

    this.en = "";
    this.fr = "";
    this.pt = "";
    this.es = "";
    this.de = "";
    this.it = "";
    //
    this.text = "";
    //
    LANG.Entries.push(this);

} // LangEntry constructor


//> LangEntry.GetXXX
LangEntry.prototype.GetXXX = function(xxx) {

    let txt = this.text;
    txt = txt.replace("XXX", xxx);
    return txt;

};


//> LangEntry.GetXXXYYY
LangEntry.prototype.GetXXXYYY = function(xxx, yyy) {

    let txt = this.text;
    txt = txt.replace("XXX", xxx);
    txt = txt.replace("YYY", yyy);
    return txt;

};