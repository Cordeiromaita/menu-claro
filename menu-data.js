/* Menu de cada restaurante. Com o sistema real, estes dados passam a vir da base de dados (GET /restaurantes/{id}/menu). */
const P=(id,cat,nome,emoji,preco,desc,origem,ing,alerg,picante,como,x={})=>({id,cat,nome,emoji,preco,desc,origem,ing,alerg,picante,como,destino:"cozinha",...x});
const B=(id,nome,emoji,preco)=>P(id,"Bebidas",nome,emoji,preco,"Bebida servida gelada.","",[nome],[],0,"",{destino:"bar"});
const MENU={
"vista-mar":{nome:"Restaurante Vista Mar",tag:"Peixe e marisco com o Índico à frente",cor:"#0F7A8C",mesas:12,pratos:[
P("vm-1","Entradas","Ceviche de pescada","🐟",380,"Peixe cru “cozinhado” em sumo de lima, com cebola roxa e coentros.","Peru",["Pescada","Lima","Cebola roxa","Coentros"],["Peixe"],1,"O peixe corta-se em cubos e fica uns minutos no sumo de lima. Serve-se logo, bem frio.",{foto:"img-vista-mar-0.jpg",video:"vid-vista-mar-0.mp4"}),
P("vm-2","Pratos","Risotto de camarão","🍤",620,"Arroz cremoso italiano, cozinhado devagar com caldo e camarão.","Itália",["Arroz arborio","Camarão","Caldo de peixe","Manteiga"],["Marisco","Lactose"],0,"O arroz mexe-se aos poucos, juntando caldo quente, até ficar cremoso."),
P("vm-3","Pratos","Caril de caranguejo","🦀",890,"Caranguejo em molho de coco e especiarias, com arroz branco.","Moçambique",["Caranguejo","Leite de coco","Gengibre"],["Marisco"],2,"O caranguejo coze devagar no molho de coco."),
P("vm-4","Sobremesas","Mousse de maracujá","🍮",260,"Sobremesa leve e fresca.","Brasil",["Maracujá","Natas"],["Lactose"],0,"A polpa mistura-se com natas batidas e vai ao frio."),
B("vm-5","Água mineral","💧",60),B("vm-6","Sumo de manga","🥭",120)]},
"bela-vista":{nome:"Restaurante Bela Vista",tag:"Cozinha de panela com varanda sobre a cidade",cor:"#9A3B6B",mesas:10,pratos:[
P("bv-1","Entradas","Bruschetta de tomate","🍅",250,"Pão tostado com tomate, alho e manjericão.","Itália",["Pão","Tomate","Alho"],["Glúten"],0,"O pão tosta-se e leva o tomate temperado por cima."),
P("bv-2","Pratos","Risotto de cogumelos","🍄",540,"Arroz cremoso italiano com cogumelos salteados. Vegetariano.","Itália",["Arroz arborio","Cogumelos","Parmesão"],["Lactose"],0,"Os cogumelos salteiam-se à parte e juntam-se ao arroz no fim.",{video:"vid-bela-vista-1.mp4"}),
P("bv-3","Pratos","Frango à zambeziana","🍗",580,"Frango grelhado num molho de coco, limão e piri-piri.","Moçambique",["Frango","Leite de coco","Limão","Piri-piri"],[],2,"O frango marina no molho e vai ao forno ou à brasa.",{foto:"img-bela-vista-2.jpg",video:"vid-bela-vista-2.mp4"}),
P("bv-4","Pratos","Matapa com arroz","🥬",420,"Folhas de mandioca cozidas com amendoim e leite de coco.","Moçambique",["Folhas de mandioca","Amendoim","Coco"],["Amendoim"],0,"As folhas cozem horas até ficarem macias e cremosas."),
P("bv-5","Sobremesas","Pastel de nata","🥧",120,"Tartelete de massa folhada com creme de ovos.","Portugal",["Massa folhada","Ovos","Leite"],["Glúten","Ovo","Lactose"],0,"O creme enche a massa e vai a forno quente."),
B("bv-6","Cerveja","🍺",90),B("bv-7","Água mineral","💧",60)]},
"tasca-do-ze":{nome:"Tasca do Zé",tag:"Petiscos e pratos da casa",cor:"#B5472A",mesas:12,pratos:[
P("tz-1","Entradas","Pão de alho gratinado","🥖",180,"Pão com manteiga de alho e queijo gratinado.","Portugal",["Pão","Manteiga","Alho","Queijo"],["Glúten","Lactose"],0,"Barra-se o pão com manteiga de alho, cobre-se de queijo e gratina.",{foto:"img-tasca-do-ze-0.jpg",video:"vid-tasca-do-ze-0.mp4"}),
P("tz-2","Pratos","Bacalhau à Brás","🍳",520,"Bacalhau desfiado com batata palha, ovo e cebola.","Portugal",["Bacalhau","Batata palha","Ovos","Cebola"],["Peixe","Ovo"],0,"O bacalhau salteia com cebola e junta-se o ovo mexido."),
P("tz-3","Pratos","Bitoque da casa","🥩",480,"Bife com ovo estrelado, batatas fritas e arroz.","Portugal",["Bife","Ovo","Batata","Arroz"],["Ovo"],0,"O bife grelha-se rápido e serve-se com ovo."),
P("tz-4","Pratos","Polvo à lagareiro","🐙",760,"Polvo assado com batatas a murro e azeite.","Portugal",["Polvo","Batata","Alho","Azeite"],["Marisco"],0,"O polvo coze até ficar tenro e assa com batatas e azeite."),
P("tz-5","Sobremesas","Pastel de nata","🥧",110,"Tartelete de massa folhada com creme de ovos.","Portugal",["Massa folhada","Ovos","Leite"],["Glúten","Ovo","Lactose"],0,"O creme enche a massa e vai a forno quente."),
P("tz-6","Sobremesas","Mousse de chocolate","🍫",190,"Mousse de chocolate leve e fofa.","França",["Chocolate","Ovos"],["Ovo"],0,"As claras batem-se e misturam-se com o chocolate derretido."),
B("tz-7","Cerveja","🍺",90),B("tz-8","Sumo natural","🍊",100)]}};
