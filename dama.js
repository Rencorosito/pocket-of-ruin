// ============ ANGIE: visitas, tratos, servicios y baile ============
// El cuerpo vive en jefes/dama.js; aquí está lo que hace, lo que dice y lo que cobra. La partida le presta D (mkD en index).
// run.dm = {sn: mesas sin visita, uo: último trato, us: último servicio, z: último tiro contado, va: visita, sv: servicio por cobrar, ef: servicio en curso, di: dinero que se llevó, mi: minuto cobrado}
// va = {t: tiros para entrar, s: tiros contados, f:'esp'|'aqui', q: tiros que le quedan, o: null|'pend'|'baile'|'si'|'no', k: trato, x: dato, cob: viene a cobrar, seg: ya hizo un segundo trato, en: ofendida, b: veces que empezó el baile}
(()=>{
const IX=()=>LANG=='en'?1:LANG=='pt'?2:0,L=a=>a[IX()],PI=Math.PI,az=(a=1,b=0)=>b+Math.random()*(a-b),de=a=>a[Math.random()*a.length|0],ent=(a,b)=>a+(Math.random()*(b-a+1)|0);
// ---- lo que dice: [español, inglés, portugués], 46 letras como mucho.
const FR={
hola:[
['Vengo de cerrar el cabaret. Me sobra noche.','Just closed the cabaret. Night\'s still young.','Acabei de fechar o cabaré. Sobrou noite.'],
['Hola, guapura. ¿Me guardaste un lugar?','Hello, gorgeous. Saved me a spot?','Oi, belezura. Guardou um lugar para mim?'],
['Me vestí de rojo para que no veas la bola.','I wore red so you\'d miss the ball.','Vim de vermelho para você errar a bola.'],
['Ya llegué. Puedes empezar a fallar.','I\'m here. You may start missing.','Cheguei. Já pode começar a errar.'],
['Buenas noches. O lo que sea esto.','Good evening. Or whatever this is.','Boa noite. Ou seja lá o que for isto.'],
['No te levantes. Bueno, tampoco puedes.','Don\'t get up. Well, you can\'t anyway.','Não se levante. Bom, nem daria.'],
['Olí tu deuda desde la barra.','I smelled your debt from the bar.','Senti o cheiro da sua dívida lá do bar.'],
['Angie. Apréndetelo, te va a salir caro.','Angie. Learn it, it\'ll cost you.','Angie. Decore, vai sair caro.'],
['¿Me extrañaste? Miente con ganas.','Did you miss me? Lie with feeling.','Sentiu saudade? Minta com vontade.'],
['Sigue, sigue. Yo solo vine a estorbar.','Go on. I only came to be in the way.','Continue. Só vim atrapalhar.'],
['Qué mesa tan viva. Qué raro, aquí.','Such a lively table. Odd, down here.','Que mesa viva. Estranho, por aqui.'],
['Traigo compañía y letra pequeña.','I bring company and fine print.','Trago companhia e letras miúdas.'],
['Me dijeron que aquí se pierde bonito.','I heard people lose beautifully here.','Disseram que aqui se perde bonito.']],
vuelve:[
['Dejamos una cuenta abierta, tú y yo.','You and I left a tab open.','Deixamos uma conta aberta, você e eu.'],
['Te fuiste sin pagar. Qué detalle.','You left without paying. How sweet.','Você saiu sem pagar. Que gentileza.'],
['Vengo por lo mío. No tardo.','I came for what\'s mine. Won\'t be long.','Vim buscar o que é meu. É rápido.'],
['Yo no olvido. Es mi peor virtud.','I never forget. It\'s my worst virtue.','Eu não esqueço. É minha pior virtude.']],
ocio:[
['¿Me miras a mí o a la ocho? Dime la verdad.','Looking at me or the eight? Be honest.','Está olhando para mim ou para a oito?'],
['Qué manos tan firmes. Lástima la puntería.','Such steady hands. Shame about the aim.','Que mãos firmes. Pena a pontaria.'],
['Si metes esa, te guiño un ojo.','Pot that one and I\'ll wink at you.','Se meter essa, eu dou uma piscadinha.'],
['Te brillan los ojos. ¿Soy yo o es la deuda?','Your eyes shine. Is it me or the debt?','Seus olhos brilham. Sou eu ou a dívida?'],
['Me gusta cómo te concentras. Voy a pararlo.','I love how you focus. I\'ll stop that.','Adoro sua concentração. Vou acabar com ela.'],
['Un suspiro mío y se te mueve el taco.','One sigh from me and your cue slips.','Um suspiro meu e seu taco escorrega.'],
['¿Esa es la que vas a tirar? Bueno.','That\'s the one you\'re shooting? Fine.','É essa que você vai jogar? Tudo bem.'],
['Respira. O no. Aquí es opcional.','Breathe. Or don\'t. It\'s optional here.','Respire. Ou não. Aqui é opcional.'],
['Alguien rezó en esa esquina. No sirvió.','Someone prayed in that corner. No luck.','Alguém rezou naquele canto. Não adiantou.'],
['Tu taco cruje. ¿O eres tú?','Your cue creaks. Or is it you?','Seu taco range. Ou é você?'],
['Conocí a uno que apuntaba igual. Pobre.','I knew one who aimed like you. Poor thing.','Conheci alguém que mirava assim. Coitado.'],
['No me mires. Mira la bola.','Don\'t look at me. Look at the ball.','Não olhe para mim. Olhe para a bola.'],
['Shhh. ¿Oyes? Es la mesa, digiriendo.','Shhh. Hear that? The table, digesting.','Shhh. Ouviu? É a mesa, digerindo.'],
['Qué calor. Debe ser el infierno de abajo.','So warm. Must be the hell downstairs.','Que calor. Deve ser o inferno de baixo.'],
['Ese paño tiene más manchas que yo.','That cloth has more stains than I do.','Esse pano tem mais manchas que eu.'],
['Tómate tu tiempo. Yo ya tomé el de otros.','Take your time. I took everyone else\'s.','Sem pressa. Já fiquei com o tempo de outros.'],
['Perdón, ¿te estaba distrayendo?','Sorry, was I distracting you?','Desculpe, eu estava te distraindo?']],
show:[
['Bailo aquí mismo. Tú sigue... si puedes.','I\'ll dance right here. Shoot... if you can.','Danço aqui mesmo. Jogue... se conseguir.'],
['Este número lo pagaban con oro.','They used to pay gold for this number.','Pagavam ouro por este número.'],
['Música, maestro. La mesa puede esperar.','Music, maestro. The table can wait.','Música, maestro. A mesa pode esperar.'],
['Primera fila. No cualquiera la consigue.','Front row. Not just anyone gets it.','Primeira fila. Não é para qualquer um.'],
['La estrella del cabaret soy yo. Mira.','I\'m the star of the cabaret. Watch.','A estrela do cabaré sou eu. Olhe.'],
['Este baile se llama Tú Fallas.','This dance is called You Miss.','Esta dança se chama Você Erra.']],
bailando:[
['Los ojos en la bola, corazón. En la bola.','Eyes on the ball, darling. The ball.','Olhos na bola, meu bem. Na bola.'],
['¿Te tiembla el taco o te gusta el ritmo?','Is your cue shaking, or is it the rhythm?','Seu taco treme ou é o ritmo?'],
['Otra vuelta y se te olvida la meta.','One more spin and you\'ll forget the goal.','Mais uma volta e você esquece a meta.'],
['Así, despacito. Tirar también es bailar.','Nice and slow. Shooting is dancing too.','Assim, devagar. Jogar também é dançar.'],
['Dicen que mis caderas embrujan troneras.','They say my hips can hex a pocket.','Dizem que meu quadril enfeitiça caçapas.'],
['No parpadees. Lo mejor viene en la vuelta.','Don\'t blink. The best part is the spin.','Não pisque. O melhor vem no giro.'],
['Tira cuando quieras. Yo no paro.','Shoot whenever you like. I won\'t stop.','Jogue quando quiser. Eu não paro.']],
finShow:[
['Gracias, gracias. Acepto propinas.','Thank you, thank you. I take tips.','Obrigada, obrigada. Aceito gorjeta.'],
['¿Aplaudes o te quedaste sin aire?','Applauding, or out of breath?','Vai aplaudir ou ficou sem ar?'],
['Función terminada. Tu puntería también.','Show\'s over. So is your aim.','Fim do show. Da sua pontaria também.'],
['Mañana hay otra función. Si sigues aquí.','Another show tomorrow. If you\'re still here.','Amanhã tem outro show. Se você estiver aí.']],
mete:[
['Uf. Hazlo otra vez, que no parpadeé.','Ooh. Again, I didn\'t blink that time.','Uau. De novo, que eu nem pisquei.'],
['Así me gusta. Con decisión.','That\'s how I like it. Decisive.','É assim que eu gosto. Com decisão.'],
['Te ganaste un beso. Al aire, claro.','You earned a kiss. An air one, of course.','Ganhou um beijo. No ar, claro.'],
['Mira nada más. Todavía hay pulso.','Look at that. Still a pulse.','Olha só. Ainda tem pulso.'],
['Cayó. Todo cae, tarde o temprano.','It fell. Everything does, in time.','Caiu. Tudo cai, cedo ou tarde.'],
['Bien. Casi me haces parpadear.','Nice. You almost made me blink.','Boa. Quase me fez piscar.'],
['¿Suerte? No, la suerte cobra más caro.','Luck? No, luck charges more.','Sorte? Não, a sorte cobra mais caro.'],
['Aplaudo con guantes. No te emociones.','I clap with gloves on. Stay calm.','Aplaudo de luvas. Não se empolgue.'],
['Esa la sentí en los huesos. Ajenos.','Felt that in my bones. Someone else\'s.','Essa eu senti nos ossos. Alheios.'],
['Qué puntería. Lástima el lugar.','What aim. Shame about the place.','Que pontaria. Pena o lugar.'],
['Otra que se va sin despedirse.','Another one gone without a goodbye.','Mais uma que se vai sem se despedir.']],
falla:[
['Fallaste en el giro. Siempre es en el giro.','Missed on the spin. It\'s always the spin.','Errou no giro. É sempre no giro.'],
['¿Te puse nervios? Qué halago.','Did I make you nervous? How flattering.','Deixei você sem jeito? Que elogio.'],
['Me mirabas a mí. Te perdono.','You were looking at me. Forgiven.','Estava olhando para mim. Eu perdoo.'],
['Ay. Eso también lo vio la casa.','Ouch. The house saw that too.','Ai. A casa também viu isso.'],
['Casi. Mi palabra favorita.','Almost. My favorite word.','Quase. Minha palavra favorita.'],
['¿Fui yo? Dime que fui yo.','Was that me? Tell me it was me.','Fui eu? Diga que fui eu.'],
['La bola te vio la cara y se arrepintió.','The ball saw your face and backed out.','A bola viu sua cara e desistiu.'],
['No pasa nada. Literalmente, nada.','Nothing happened. Literally nothing.','Não foi nada. Literalmente, nada.'],
['Guardaré ese tiro en mi colección.','I\'ll keep that shot in my collection.','Vou guardar essa tacada na coleção.'],
['Bonito ruido. ¿Y la bola?','Lovely noise. And the ball?','Belo barulho. E a bola?'],
['He visto velorios con más puntería.','I\'ve seen wakes with better aim.','Já vi velórios com mais pontaria.']],
blanca:[
['La blanca se fue. Yo haría lo mismo.','The cue ball left. I would too.','A branca foi embora. Eu também iria.'],
['Tan pálida y tan decidida.','So pale and so determined.','Tão pálida e tão decidida.'],
['Esa no era. Pero qué elegancia.','Wrong one. Such elegance, though.','Não era essa. Mas que elegância.'],
['La blanca adentro. Un clásico triste.','Cue ball down. A sad classic.','A branca caiu. Um clássico triste.'],
['Se tiró de cabeza a la fosa. Valiente.','Straight into the Pit. Brave thing.','Foi direto para a fossa. Corajosa.']],
trago:[
['Un trago conmigo. Yo pongo la mirada.','A drink with me. I\'ll bring the look.','Uma bebida comigo. O olhar é por minha conta.'],
['Invita la casa. La casa soy yo.','On the house. I\'m the house.','É por conta da casa. A casa sou eu.'],
['Bebe. La copa casi no muerde.','Drink. The glass hardly bites.','Beba. A taça quase não morde.'],
['Lo serví pensando en ti. Con guantes.','I poured it thinking of you. With gloves.','Servi pensando em você. De luvas.'],
['Un trago. El hielo es de confianza.','One drink. The ice can be trusted.','Um gole. O gelo é de confiança.'],
['Brindemos por lo que te queda.','Let\'s toast to what you have left.','Um brinde ao que lhe resta.']],
baile:[
['Ven. Prometo pisarte solo el corazón.','Come. I\'ll only step on your heart.','Vem. Só vou pisar no seu coração.'],
['Suena algo. ¿Bailas o te escondes?','Music. Do you dance or hide?','Está tocando algo. Dança ou se esconde?'],
['Un baile. Los pies los pongo yo.','One dance. I\'ll bring the feet.','Uma dança. Os pés são por minha conta.'],
['Siete pasos. Nadie ha muerto en el sexto.','Seven steps. Nobody died on the sixth.','Sete passos. Ninguém morreu no sexto.'],
['La mesa espera. La música no.','The table can wait. The music can\'t.','A mesa espera. A música não.']],
dinero:[
['Dame tu dinero y yo te doy una sonrisa.','Give me your money, I\'ll give you a smile.','Me dê seu dinheiro e eu dou um sorriso.'],
['Préstame algo. Conozco una puerta.','Lend me some. I know a door.','Me empreste algo. Conheço uma porta.'],
['Tu dinero se aburre contigo. Dámelo.','Your money is bored with you. Hand it over.','Seu dinheiro está entediado. Me dê.'],
['Lo saco a pasear. A veces regresa.','I\'ll take it for a walk. It may return.','Levo ele para passear. Às vezes volta.'],
['Confía en mí. Es un error divertido.','Trust me. It\'s a fun mistake.','Confie em mim. É um erro divertido.']],
siTrago:[
['Hasta el fondo. El fondo es aquí.','Bottoms up. This is the bottom.','Até o fundo. O fundo é aqui.'],
['Salud. Es una forma de decir.','Cheers. In a manner of speaking.','Saúde. É modo de dizer.'],
['Buena elección. Mala costumbre.','Good choice. Bad habit.','Boa escolha. Mau costume.'],
['Ya no hay vuelta. Sabe a cereza.','No way back now. Tastes of cherry.','Agora não tem volta. Tem gosto de cereja.']],
siDinero:[
['Qué bonito pesa. Ya vuelvo. Creo.','Lovely weight. Be right back. I think.','Que peso bonito. Já volto. Acho.'],
['Lo voy a cuidar como si fuera ajeno.','I\'ll guard it as if it weren\'t mine.','Vou cuidar como se fosse alheio.'],
['Contado dos veces. Una por placer.','Counted twice. Once for pleasure.','Contado duas vezes. Uma por gosto.'],
['Despídete de él, por si acaso.','Say goodbye to it, just in case.','Despeça-se dele, por via das dúvidas.']],
siBaile:[
['Tu mano está fría. Combina.','Your hand is cold. It suits you.','Sua mão está fria. Combina.'],
['Sígueme. No mires abajo.','Follow me. Don\'t look down.','Me siga. Não olhe para baixo.'],
['Despacio. El piso guarda rencor.','Slowly. The floor holds grudges.','Devagar. O chão guarda rancor.'],
['Cuenta conmigo. Hasta siete.','Count with me. Up to seven.','Conte comigo. Até sete.']],
no:[
['Nadie me dice que no. Dos veces.','Nobody tells me no. Twice.','Ninguém me diz não. Duas vezes.'],
['Te haces de rogar. Me encanta.','Playing hard to get. I love it.','Se fazendo de difícil. Adoro.'],
['No. Qué palabra tan pequeña.','No. Such a small word.','Não. Que palavra pequena.'],
['Me ofendes. Lo apunto. Con fecha.','I\'m offended. Noted. With the date.','Me ofende. Vou anotar. Com data.'],
['Tú te lo pierdes. Yo me lo quedo.','Your loss. I\'ll be keeping it.','Azar o seu. Eu fico com ele.'],
['Hasta la mesa sintió ese desprecio.','Even the table felt that snub.','Até a mesa sentiu esse desprezo.'],
['Bien. Tiro mi encanto a la basura.','Fine. My charm goes in the trash.','Certo. Jogo meu charme no lixo.']],
ignora:[
['¿Tirar es tu respuesta? Muy fino.','Shooting is your answer? Classy.','Jogar é sua resposta? Que fino.'],
['Lo tomo como un no con buenos modales.','I\'ll take that as a polite no.','Vou entender como um não educado.'],
['Ya veo. Primero la mesa. Siempre.','I see. The table first. Always.','Entendi. Primeiro a mesa. Sempre.'],
['Hablaba contigo, pero sigue.','I was talking to you, but go on.','Eu falava com você, mas continue.']],
bien:[
['Cuidado. Me puedo acostumbrar a esto.','Careful. I could get used to this.','Cuidado. Posso me acostumar com isso.'],
['Tienes ritmo. ¿A quién se lo quitaste?','You have rhythm. Who did you take it from?','Você tem ritmo. De quem tirou?'],
['Nadie me había seguido hasta el final.','Nobody ever followed me to the end.','Ninguém tinha me seguido até o fim.'],
['Bailas mejor de lo que debes.','You dance better than you owe.','Você dança melhor do que deve.'],
['Bravo. El piso pidió otra.','Bravo. The floor wants another.','Bravo. O chão pediu bis.']],
mal:[
['Pisaste tres fantasmas. Y a mí.','You stepped on three ghosts. And me.','Pisou em três fantasmas. E em mim.'],
['Eso fue un temblor, no un baile.','That was a tremor, not a dance.','Isso foi um tremor, não uma dança.'],
['Lo contaré en los velorios. Gracias.','I\'ll tell it at wakes. Thank you.','Vou contar isso nos velórios. Grata.'],
['Dos pies, y ninguno de acuerdo.','Two feet, and neither agreed.','Dois pés, e nenhum de acordo.']],
doble:[
['Volvió con compañía. No preguntes.','It came back with company. Don\'t ask.','Voltou acompanhado. Não pergunte.'],
['El doble. Hoy me porté bien.','Double. I behaved myself today.','O dobro. Hoje me comportei bem.'],
['Tu dinero hizo amigos.','Your money made friends.','Seu dinheiro fez amigos.']],
igual:[
['Intacto. Hasta yo me sorprendo.','Untouched. Even I am surprised.','Intacto. Até eu me surpreendo.'],
['Ni más ni menos. Qué aburrimiento.','No more, no less. How dull.','Nem mais, nem menos. Que tédio.'],
['Salió, miró el mundo y regresó.','It went out, saw the world, came back.','Saiu, viu o mundo e voltou.']],
recuerdo:[
['Del dinero no sé. Ten una tiza.','No idea about the money. Have a chalk.','Do dinheiro não sei. Tome um giz.'],
['Se perdió. Te traje un recuerdo.','It got lost. I brought you a souvenir.','Ele se perdeu. Trouxe uma lembrança.'],
['Una tiza. Es casi lo mismo.','One chalk. It\'s nearly the same.','Um giz. É quase a mesma coisa.']],
sombra:[
['Tu sombra. Te la devuelvo planchada.','Your shadow. I\'ll return it ironed.','Sua sombra. Devolvo passada a ferro.'],
['Me queda mejor a mí, tu sombra.','Your shadow looks better on me.','Sua sombra fica melhor em mim.'],
['Sin sombra se apunta raro. Ya verás.','Aiming feels odd without a shadow.','Sem sombra, mirar é estranho. Vai ver.'],
['Descósela con cuidado. Es de seda.','Unstitch it gently. It\'s silk.','Descosture com cuidado. É de seda.']],
latido:[
['Un latido. Tienes muchos. Creo.','One heartbeat. You have plenty. I think.','Uma batida. Você tem muitas. Acho.'],
['Lo puse en la mesa. ¿Lo oyes?','I put it in the table. Hear it?','Coloquei na mesa. Está ouvindo?'],
['Late bonito. Un poco desafinado.','It beats nicely. A little off-key.','Bate bonito. Um pouco desafinado.'],
['Solo uno. Los demás te los cuido luego.','Just the one. The rest can wait.','Só uma. As outras ficam para depois.']],
minuto:[
['Un minuto de tu vida. No era el mejor.','A minute of your life. Not the best one.','Um minuto da sua vida. Não era o melhor.'],
['Lo guardo en un frasco, con los otros.','It goes in a jar, with the others.','Vai num frasco, junto com os outros.'],
['Ni lo vas a notar. En esta mesa.','You won\'t notice. Not at this table.','Você nem vai notar. Nesta mesa.'],
['Sesenta segundos. Yo invito el resto.','Sixty seconds. The rest is on me.','Sessenta segundos. O resto eu pago.']],
collar:[
['Esa bola combina con mis perlas.','That ball goes with my pearls.','Essa bola combina com minhas pérolas.'],
['Una más y cierro el collar.','One more and the necklace is done.','Mais uma e eu fecho o colar.'],
['No llores, tienes otras.','Don\'t cry, you have others.','Não chore, você tem outras.'],
['Brilla más conmigo. Es la verdad.','It shines more on me. It\'s true.','Brilha mais comigo. É verdade.']],
racha:[
['Tu racha. Me la llevo puesta.','Your streak. I\'ll wear it out.','Sua sequência. Já saio usando.'],
['La suerte se presta. Esta no vuelve.','Luck is lent. This one won\'t return.','A sorte se empresta. Esta não volta.'],
['Qué racha tan tibia. Es mía.','Such a warm streak. It\'s mine.','Que sequência morninha. É minha.'],
['Empieza de cero. Rejuvenece.','Start from zero. It keeps you young.','Comece do zero. Rejuvenesce.']],
propina:[
['La sonrisa no venía incluida.','The smile wasn\'t included.','O sorriso não estava incluído.'],
['Sonreí dos veces. Conté las dos.','I smiled twice. I counted both.','Sorri duas vezes. Contei as duas.'],
['Propina. La palabra más tierna.','A tip. The tenderest word.','Gorjeta. A palavra mais doce.'],
['Los dientes también cobran.','Teeth charge a fee too.','Os dentes também cobram.']],
palabra:[
['Tu última palabra. Ya está tachada.','Your last word. Already crossed out.','Sua última palavra. Já está riscada.'],
['Siempre quise tener la última palabra.','I always wanted the last word.','Sempre quis ter a última palavra.'],
['Hablabas demasiado. Yo corrijo.','You talked too much. I edit.','Você falava demais. Eu corrijo.'],
['Tacho, luego existo.','I cross out, therefore I am.','Risco, logo existo.']],
perfume:[
['Es de luto y jazmín. Se queda un rato.','Mourning and jasmine. It lingers.','É de luto e jasmim. Demora a sair.'],
['Un poco aquí. ¿Qué tronera?','A little here. What pocket?','Um pouco aqui. Que caçapa?'],
['No tosas. Es carísimo.','Don\'t cough. It\'s very expensive.','Não tussa. É caríssimo.'],
['Huele a mí. La tronera sigue ahí.','Smells of me. The pocket is still there.','Tem meu cheiro. A caçapa segue aí.']],
adios:[
['Piensa en mí en la próxima falla.','Think of me on your next miss.','Pense em mim no próximo erro.'],
['Un beso. Cóbralo cuando ganes.','A kiss. Collect it when you win.','Um beijo. Cobre quando ganhar.'],
['Me voy. Quédate con la culpa.','I\'m off. You can keep the guilt.','Vou embora. Fique com a culpa.'],
['Otra mesa me necesita. O me debe.','Another table needs me. Or owes me.','Outra mesa precisa de mim. Ou me deve.'],
['No me sigas. Nadie vuelve de ahí.','Don\'t follow me. No one comes back.','Não me siga. Ninguém volta de lá.'],
['Fue un gusto. Para alguien.','It was a pleasure. For someone.','Foi um prazer. Para alguém.'],
['Nos vemos abajo. Más abajo.','See you below. Further below.','Nos vemos lá embaixo. Mais embaixo.'],
['Si preguntan, nunca estuve aquí.','If anyone asks, I was never here.','Se perguntarem, nunca estive aqui.']]};
const JF_={
viuda:[
['La Viuda y yo compartimos florista.','The Widow and I share a florist.','A Viúva e eu temos o mesmo florista.'],
['La Viuda usa negro. Yo no espero al luto.','The Widow wears black. I don\'t wait for it.','A Viúva usa preto. Eu não espero o luto.'],
['Si La Viuda te da flores, no las huelas.','If The Widow gives you flowers, don\'t sniff.','Se A Viúva te der flores, não cheire.']],
relojero:[
['El Relojero me debe tres horas y una cena.','The Watchmaker owes me dinner. And 3 hours.','O Relojoeiro me deve três horas e um jantar.'],
['El Relojero cuenta segundos. Yo, excusas.','The Watchmaker counts seconds. I, excuses.','O Relojoeiro conta segundos. Eu, desculpas.'],
['Hice esperar al Relojero. Lloró aceite.','I kept The Watchmaker waiting. He wept oil.','Fiz o Relojoeiro esperar. Chorou óleo.']],
arbitro:[
['El Árbitro me expulsó una vez. Volví peor.','The Referee ejected me. I came back worse.','O Árbitro me expulsou. Voltei pior.'],
['El Árbitro pita. Yo silbo. Nadie obedece.','The Referee whistles. So do I. No one obeys.','O Árbitro apita. Eu assobio. Dá no mesmo.'],
['Le escondí el reglamento al Árbitro.','I hid the rulebook from The Referee.','Escondi o livro de regras do Árbitro.']],
banquera:[
['La Banquera cobra intereses. Yo, rarezas.','The Banker charges interest. I, oddities.','A Banqueira cobra juros. Eu, raridades.'],
['La Banquera cuenta monedas para dormir.','The Banker counts coins to fall asleep.','A Banqueira conta moedas para dormir.'],
['Pedí un préstamo. La Banquera aún se ríe.','I asked for a loan. The Banker still laughs.','Pedi empréstimo. A Banqueira ainda ri.']],
cobrador:[
['El Cobrador toca la puerta. Yo ya entré.','The Collector knocks. I\'m already inside.','O Cobrador bate na porta. Eu já entrei.'],
['El Cobrador cobra por oficio. Yo, por gusto.','The Collector does it for pay. I, for fun.','O Cobrador cobra por ofício. Eu, por gosto.'],
['El Cobrador nunca me encontró en casa.','The Collector never found me at home.','O Cobrador nunca me encontrou em casa.']],
ocho:[
['El Ocho y yo no hablamos. Se traga todo.','The Eight and I don\'t talk. It eats words.','O Oito e eu não falamos. Ele engole tudo.'],
['Tan redondo, El Ocho. Y tan vacío.','So round, The Eight. And so empty.','Tão redondo, O Oito. E tão vazio.'],
['El Ocho me quiso tragar. Le caí pesada.','The Eight tried to eat me. I disagreed.','O Oito quis me engolir. Fui indigesta.']]};
// ---- textos de la interfaz
const TX={
trago:['Un trago','A drink','Uma bebida'],baile:['Un baile','A dance','Uma dança'],dinero:['Tu dinero','Your money','Seu dinheiro'],
mesa:['Solo en esta mesa','This table only','Só nesta mesa'],
gB:['7 pasos. Con 5 bien, {a}. Los 7: +2 tizas más.','7 steps. Get 5 right: {a}. All 7: +2 extra chalk.','7 passos. Acerte 5: {a}. Os 7: +2 gizes a mais.'],
gD:['Le das ${n} ahora. Vuelve con el doble, con lo mismo o solo con 1 tiza.','You give her ${n} now. She returns double, the same, or just 1 chalk.','Você dá ${n} agora. Ela volta com o dobro, o mesmo ou só 1 giz.'],
aviso:['Luego cobra un servicio. No dice cuál.','She bills a service later. No details.','Depois cobra um serviço. Não diz qual.'],
si:['Acepto','Accept','Aceito'],no:['No, gracias','No thanks','Não, valeu'],
trato:['Trato','Deal','Trato'],ver:['Ver el trato de Angie','See Angie\'s deal','Ver o trato de Angie'],
serv:['Servicio de Angie','Angie\'s service','Serviço de Angie'],cob:['Cobrado','Charged','Cobrado'],ok:['Cerrar recibo','Close receipt','Fechar recibo'],
curso:['En curso','In effect','Em vigor'],verS:['Ver el recibo','See the receipt','Ver o recibo'],
t1:['+1\u00a0tiro','+1\u00a0shot','+1\u00a0tacada'],tl:['+1\u00a0tiro con\u00a0línea','+1\u00a0shot with\u00a0aim\u00a0line','+1\u00a0tacada com\u00a0linha'],
nada:['Sin premio esta vez','No prize this time','Sem prêmio desta vez'],tz2:['+2\u00a0tizas','+2\u00a0chalk','+2\u00a0gizes'],
como:['Repite el paso cuando se cierre el aro','Match the step as the ring closes','Repita o passo quando o aro fechar'],
comoQ:['Repite el paso cuando se encienda','Match the step when it lights up','Repita o passo quando acender'],
izq:['Izquierda','Left','Esquerda'],gir:['Giro','Turn','Giro'],der:['Derecha','Right','Direita'],salta:['Dejar el baile','Leave the dance','Sair da dança'],
perf:['¡Perfecto!','Perfect!','Perfeito!'],b1:['¡Bien!','Good!','Boa!'],b0:['Fuera de paso','Out of step','Fora do passo'],
fin:['{n} de 7 pasos','{n} of 7 steps','{n} de 7 passos'],
vD:['Angie devuelve ${n}','Angie returns ${n}','Angie devolve ${n}'],v2:['El doble de lo que le diste','Twice what you gave her','O dobro do que você deu'],v1:['Lo mismo que le diste','Exactly what you gave her','O mesmo que você deu'],v0:['Angie volvió sin tu dinero','Angie came back without your money','Angie voltou sem seu dinheiro'],vz:['Te deja 1 tiza de recuerdo','She leaves you 1 chalk as a souvenir','Ela deixa 1 giz de lembrança'],
min:['Angie ya cobró su minuto','Angie already took her minute','Angie já cobrou seu minuto'],minC:['Empiezas esta mesa con 1 tiro menos','You start this table with 1 shot less','Você começa esta mesa com 1 tacada a menos'],minJ:['Empiezas el duelo con 1 tiro con línea menos','You start the duel with 1 lined shot less','Você começa o duelo com 1 tacada com linha a menos'],
una:['1 vez','Once','1 vez'],nt:['{n} tiros','{n} shots','{n} tacadas'],nt1:['1 tiro','1 shot','1 tacada'],prox:['Próxima mesa','Next table','Próxima mesa'],em:['Esta mesa','This table','Esta mesa'],
region:['Trato de Angie','Angie\'s deal','Trato de Angie']};
// lo útil de cada trago cuando el saque ya pasó
const TRG={sangre:0,embalsamar:['Las bolas ruedan 43% más lejos','Balls roll 43% farther','As bolas rolam 43% mais longe'],vino:['×2 multi si metes por combinación','×2 mult if you pot by combination','×2 multi se encaçapar por combinação'],tonico:['+1 multi por cada choque fuerte','+1 mult per hard collision','+1 multi por choque forte entre bolas'],aguardiente:['×3 multi, pero tiras sin línea','×3 mult, but no aim line','×3 multi, mas sem linha de mira'],bilis:['Ves el mejor tiro. ×4 si metes la 8','See the best shot. ×4 if you pot the 8','Veja a melhor tacada. ×4 com a 8']};
// ---- los servicios. w: peso; n: nombre, q: qué hace, c: letrero corto, l: tiros que dura, va(): se puede cobrar, hace(): lo cobra
const st=()=>DAMA.D.run.st,lib=()=>{const r=DAMA.D.run;return Math.max(0,Math.floor(r.cash-Math.max(0,r.st.won||0)))},vivas=()=>DAMA.D.G.b.filter(b=>b.n&&!b.in),tieneT=k=>(DAMA.D.run.dr||[]).some(d=>d.id==k);
const colV=()=>{const D=DAMA.D,s=st(),q=vivas().filter(b=>b.n!=8&&!b.t&&!(s.call&&s.call.n==b.n)).sort((a,b)=>D.NV(a.n)-D.NV(b.n));return q.slice(0,Math.ceil(q.length/2))},propV=()=>Math.floor(Math.min(lib()*.08,DAMA.D.cuota()*.25));
const SV={
sombra:{w:3,l:2,n:['Tu sombra','Your shadow','Sua sombra'],c:['Sombra','Shadow','Sombra'],q:['Tiras sin línea de puntería.','You shoot without an aim line.','Você joga sem a linha de mira.'],va:()=>!st().du&&st().left>=4&&!tieneT('aguardiente')&&!DAMA.D.has('venda')},
latido:{w:3,l:3,n:['Un latido tuyo','One of your heartbeats','Uma batida sua'],c:['Latido','Heartbeat','Batida'],q:['La mesa late y la línea parpadea.','The table thumps and the line blinks.','A mesa pulsa e a linha pisca.'],va:()=>1},
minuto:{w:1.5,n:['Un minuto de tu vida','A minute of your life','Um minuto da sua vida'],q:['Empiezas con 1 tiro menos.','You start with 1 shot less.','Você começa com 1 tacada a menos.'],qj:['Empiezas el duelo con 1 tiro con línea menos.','You start the duel with 1 lined shot less.','Começa o duelo com 1 tacada com linha a menos.'],d:'prox',
 va:()=>{const D=DAMA.D,r=D.run;return!r.dmx&&!r.dm.mi&&D.perd()>0&&D.meta.suave!=2&&!st().du&&(st().n||0)-(tieneT('sangre')?1:0)-1>=4},hace(){const r=DAMA.D.run;r.dmx=(r.dmx||0)-1;r.dm.mi=1;return{j:r.mesa==2?1:0}}},
collar:{w:2,n:['Una bola para su collar','A ball for her necklace','Uma bola para o colar'],q:['Se lleva la {n} sin que la metas.','She takes the {n} before you can pot it.','Ela leva a {n} antes de você.'],d:'em',va:()=>!st().du&&vivas().length>=6&&colV().length>0,hace(){const D=DAMA.D,b=de(colV());b.in=1;D.skin();const m=D.T3.bm&&D.T3.bm[b.n];if(m){m.visible=true;m.userData.f={p:{x:b.x*.8,y:b.y-.3},vy:D.calma()?0:2.1}}D.burst(b.x,b.y,'#d3203a',26,1);return{n:D.NV(b.n)}}},
racha:{w:2,n:['Tu buena racha','Your lucky streak','Sua sequência'],q:['La racha vuelve a cero.','Your streak goes back to zero.','A sequência volta a zero.'],d:'una',va:()=>st().rac>=2,hace(){st().rac=0;return{}}},
propina:{w:2,n:['Propina por la sonrisa','A tip for the smile','Gorjeta pelo sorriso'],q:['Se queda con ${n}. La meta de la mesa no se toca.','She keeps ${n}. The table goal is untouched.','Ela fica com ${n}. A meta da mesa não muda.'],d:'una',va:()=>propV()>=5,hace(){const n=propV();DAMA.D.run.cash-=n;return{n}}},
palabra:{w:2.5,l:2,n:['Tu última palabra','Your last word','Sua última palavra'],c:['Tachado','Crossed out','Riscado'],q:['Los avisos salen tachados.','Notices come out crossed out.','Os avisos saem riscados.'],va:()=>1},
perfume:{w:3,l:2,n:['Lugar para su perfume','Room for her perfume','Lugar para o perfume'],c:['Perfume','Perfume','Perfume'],q:['Una nube tapa una tronera. Sigue abierta.','A cloud hides one pocket. It\'s still open.','Uma nuvem cobre uma caçapa. Segue aberta.'],va:()=>st().left>1||st().du,hace(){const s=st(),o=[0,1,2,3,4,5].filter(i=>i!=s.rp&&!(s.call&&s.call.pk==i));return{pk:de(o)}}}};
const LEVES=['latido','palabra'],PARA={dinero:{minuto:0,propina:0,collar:1},leve:null};
// ---- estado de la sesión (no se guarda)
let sh=null,tsh=0,foco=null,ush='';
let R0=null,S0=null,T=0,ta=0,cola=[],tof=0,par=0,tpar=0,sus=0,tid=6,pwA=0,tw=0,yendo=0,uiK='',abierta=0,tAb=0,recibo=null,b=null,errs=0,tl=1.2,lub=0,nube=null,usad={},sale=0,cam0=null,zq=0,zs=0,jhA=0;
const $=i=>document.getElementById(i),fill=(s,o)=>s.replace(/\{(\w)\}/g,(m,k)=>o[k]!=null?o[k]:m);
const est=()=>{const r=DAMA.D.run;return r.dm||(r.dm={sn:0,uo:'',us:'',z:0,va:null,sv:null,ef:null,di:null,mi:0})};
const DAMA=window.DAMA={D:null,F:null,ocupa:0,fuerza:0,FR,JF_,SV,TX,
liga(D){this.D=D;if(window.creaJF&&window.JEFES&&JEFES.dama){this.F=creaJF('dmb');this.F.liga(D.liga())}teclas()},
on(){return!!(this.F&&this.F.on())},
mueve(){const E=this.F&&this.F.E;return!!E&&(E.v>.05||!!E.gesto||!!this.ocupa)},
vuelve(){R0=S0=null},mesa(){R0=S0=null},
get b(){return b},
paso(dt){try{paso(Math.min(.1,dt||0))}catch(e){console.error('dama',e);errs++;try{this.fuera()}catch(_){this.ocupa=0}}},
// la saca sin drama: se usa al apagar las visitas o si algo falló
fuera(){const D=this.D,r=D.run;if(this.ocupa)sueltaCam();limpia();if(this.F)this.F.sale();if(r&&r.dm){const d=r.dm;if(d.di){r.cash+=d.di.a;d.di=null}d.va=d.sv=d.ef=null}yendo=0},
tiro(p,s){try{cuenta(p,s)}catch(e){console.error('dama',e);errs++}},
fin(){try{const D=this.D,r=D.run;if(this.ocupa)sueltaCam();limpia();if(this.F)this.F.sale();yendo=0;if(!r||!r.dm)return;const d=r.dm;if(d.di)devuelve(1);d.va=null;d.ef=null;if(d.sv)d.sv.en=0}catch(e){console.error('dama',e);this.ocupa=0}},
tapa(){if(this.ocupa)return true;const r=this.D&&this.D.run,s=r&&r.st;if(!s||!r.dm||s.use&&s.use.laser)return false;const e=r.dm.ef;if(e&&e.id=='sombra'&&(s.left>1||s.du))return true;return T<par},
camara(){try{camara()}catch(e){console.error('dama',e);sueltaCam()}},
toca(x){try{toca(x)}catch(e){console.error('dama',e);errs++;this.fuera()}}};
// ---- decidir la visita
function elegible(){const r=DAMA.D.run,s=r.st;return!!(s.goal||s.du)&&!(r.pl==1&&r.mesa==1)}
function sync(){const D=DAMA.D,r=D.run;R0=r;S0=r.st;if(DAMA.ocupa)sueltaCam();limpia();if(DAMA.F)DAMA.F.sale();yendo=0;usad=DAMA.us_&&DAMA.us_.r==r.dm?usad:{};const d=est();DAMA.us_={r:d};if(d.va&&d.va.k=='baile'&&(d.va.o=='pend'||d.va.o=='baile')){d.va.o=null;d.va.k=''}
 if(!r.st.dm){r.st.dm=1;d.va=null;d.ef=null;if(d.mi&&!r.dmx){d.mi=0;en(2.4,()=>D.toast(L(TX.min),L(r.st.du?TX.minJ:TX.minC)))}
  if(!elegible())return;const cob=d.sv?1:0,si=DAMA.fuerza||cob||d.sn>=2||Math.random()<(r.st.du?.2:.25)/* con la garantía de 1 en 3 queda en 36% y 45% */;d.sn=si?0:d.sn+1;if(si)d.va={t:cob?1:ent(1,3),s:0,f:'esp',q:0,o:null,cob}}
 else if(d.va&&d.va.f=='aqui'){entra(1);tof=T+1.3}
 if(d.ef&&d.ef.id=='perfume')ponNube(d.ef.pk);if(d.ef&&d.ef.id=='palabra')document.body.classList.add('dm-tacha')}
const en=(s,f)=>cola.push([T+s,f]);
function limpia(){finShow(1);cola=[];par=0;sus=0;abierta=0;recibo=null;b=null;pinta('');quitaNube();document.body.classList.remove('dm-tacha','dm-carta','dm-baile');const e=$('dmb');if(e)e.hidden=true}
// ---- entrar, salir y pasear
const LA=()=>DAMA.D.LAND(),lejos=()=>LA()?[-1.2,0]:[0,-1.84];
function entra(re){const F=DAMA.F;if(!F)return 0;const z=Math.random()<.5?-1:1,casa=re?(LA()?[-1.2,.7*z]:[.8*z,-1.8]):LA()?[-1.75,1.5*z]:[1.65*z,-2.05];if(!F.entra('dama',casa))return 0;
 F.va(F.cerca(...(LA()?[-1.3,.75*-z]:[1.05,-1.7])));F.uF.value=0;const E=F.E;E.sig=8;tid=az(9,6);tw=T;return 1}
function dice(k,lista){const F=DAMA.F,E=F&&F.E;if(!E)return;const a=lista||FR[k];let u=usad[k]||(usad[k]=[]);if(u.length>=a.length)u=usad[k]=u.slice(-1);let i;do i=Math.random()*a.length|0;while(u.includes(i)&&a.length>1);u.push(i);const t=L(a[i]);F.habla(t);return t}
const gesto=(n,s)=>DAMA.F&&DAMA.F.E&&DAMA.F.gesto(n,s);
const jefeHabla=()=>window.JF&&JF.E&&JF.E.habla>0;
function vete(){const D=DAMA.D,d=est(),F=DAMA.F,E=F.E;let k='adios';if(d.di)k=devuelve();d.va=null;D.snap();D.hud();if(E){dice(k);gesto('despide',2.2);sale=1;yendo=T+3.4;const x=Math.sign(LA()?E.z:E.x)||1;en(1.3,()=>F.E&&F.va(F.cerca(...(LA()?[-1.3,1.5*x]:[1.3*x,-1.5]))))}else yendo=T}
// dinero: lo que trae quedó decidido al dárselo, así recargar no lo cambia
function devuelve(calla){const D=DAMA.D,r=D.run,d=r.dm,{a,r:q}=d.di;d.di=null;if(q){r.cash+=a*q;D.toast(fill(L(TX.vD),{n:D.fmt(a*q)}),L(q==2?TX.v2:TX.v1));if(!calla)S('win')}else{r.tz+=1;D.toast(L(TX.v0),L(TX.vz))}return q==2?'doble':q?'igual':'recuerdo'}
const S=k=>{const s=DAMA.D.S_;s&&s[k]&&s[k]()};
// ---- los tiros
function cuenta(p,s){const D=DAMA.D,r=D.run;if(!r||r!==R0||r.st!==S0||!r.dm)return;const d=r.dm,v=d.va,z=r.st.ti&&r.st.ti.z;ta=0;abierta=0;recibo=null;
 if(!z||z!==d.z){d.z=z||0;if(d.ef&&d.ef.l&&--d.ef.l<=0){if(d.ef.id=='perfume')quitaNube();if(d.ef.id=='palabra')en(2.5,()=>{const e=est().ef;if(!e||e.id!='palabra')document.body.classList.remove('dm-tacha')});d.ef=null}
  if(v){v.s++;if(v.f=='aqui'){v.q--;if(v.en)v.en--;if(d.sv)d.sv.en--;if(v.o=='pend'){v.o='no';v.ig=1}}}}
 if(!v||v.f!='aqui'||!DAMA.on())return;
 if(v.ig){v.ig=0;en(.5,()=>{dice('ignora');gesto('abanica',2)});return}
 const k=s?'blanca':p?'mete':'falla';if(Math.random()<.82)en(.55,()=>{dice(k);sh||gesto(k=='mete'?de(['aplaude','beso','guino']):k=='blanca'?'rie':de(['rie','abanica','pelo']),2);tid=az(9,5)})}
// ---- cada cuadro
function paso(dt){const D=DAMA.D,G=D.G,r=D.run,F=DAMA.F;T+=dt;
 if(!r||!r.st||G.side||r.tut||r.st.bet||D.meta.nd==1||errs>4){if(DAMA.on()||DAMA.ocupa||uiK||nube||r&&r.dm&&D.meta.nd==1&&(r.dm.va||r.dm.di||r.dm.sv)){if(D.meta.nd==1)DAMA.fuera();else{if(DAMA.ocupa)sueltaCam();limpia();F&&F.sale()}}R0=S0=null;return}
 if(G.mode=='menu'||G.mode=='fall'){if(DAMA.ocupa)sueltaCam();F&&F.sale();R0=S0=null;return}
 if(r!==R0||r.st!==S0)sync();
 const d=est(),v=d.va,ver=D.ver(),aim=G.mode=='aim'&&ver&&D.libreOv()&&!G.pr;ta=aim?ta+dt:0;
 if(ver)for(let i=0;i<cola.length;i++)if(T>=cola[i][0]){const f=cola.splice(i--,1)[0][1];f()}
 if(v&&v.f=='esp'&&v.s>=v.t&&aim&&ta>.5&&!yendo){if(entra()){v.f='aqui';v.q=v.cob?ent(1,2):ent(2,4);D.snap();tof=T+3;en(.7,()=>{dice(v.cob?'vuelve':'hola');gesto(v.cob?'saluda':de(['saluda','guino']),2.4)})}else d.va=null}
 if(v&&v.f=='aqui'&&DAMA.on()&&!DAMA.ocupa){
  if(aim&&v.o=='baile'&&ta>.8)empieza();
  else if(aim&&!sh&&d.sv&&d.sv.en<=0&&v.o!='pend'&&ta>1.1&&T>tof-1)cobra();
  else if(aim&&!sh&&!v.cob&&!v.o&&!d.sv&&T>tof&&(v.sh||T>tof+14)&&ta>.6&&!recibo)ofrece();
  else if(aim&&!sh&&v.q<=0&&!d.sv&&v.o!='pend'&&v.o!='baile'&&ta>1.2&&!recibo&&(v.o||v.cob||T>tof))vete();
  else if(sh)pasoShow(dt,aim);
  // baila apenas llega y otra vez si se queda
  else if(aim&&!abierta&&v.o!='pend'&&!recibo&&!v.en&&!DAMA.F.E.gesto&&!(DAMA.F.E.habla>0)&&!jefeHabla()&&v.q>0&&ta>1&&T-tsh>(v.sh?20:3)&&T-tw>2.4){v.sh=1;empiezaShow()}
  else ronda(dt,aim,v,d)}
 if(d.ef&&d.ef.id=='latido')late(aim,dt);
 if(nube)mueveNube();if(foco)mueveFoco(dt);
 if(DAMA.on())cuadro(dt,G,ver);
 if(yendo&&T>yendo){yendo=0;F&&F.sale()}
 if(b)baila(dt,G);
 if(aim&&G.pw>.08&&abierta&&T-tAb>.4)abierta=0;
 interfaz(aim,v,d)}
function cuadro(dt,G,ver){const D=DAMA.D,F=DAMA.F;let f=null,m=.02;if(G.mode=='roll'&&G.S)for(const q of G.S.b){const w=Math.hypot(q.vx,q.vy);if(!q.in&&w>m){m=w;f=[q.x,0,q.y]}}const c=G.b[0],o=D.T3.cue.position,z=D.zona(),oc=DAMA.ocupa;
 // su globo no se monta en los avisos ni en los boletos, y se calla si el jefe habla
 if(!LA()){if(++zq%8==1){const e=document.querySelector('#say .m');zs=e&&getComputedStyle(e).visibility!='hidden'?e.getBoundingClientRect().bottom:0}const q=uiK[0]=='t'&&document.querySelector('.dmt'),w=q?q.offsetWidth+10:0,ap=w>z.width-190,k=Math.max(ap?50:0,Math.min(70,zs-z.top));if(k>0){z.top+=k;z.height-=k}if(w&&!ap)z.width-=w;const m=w&&!ap?Math.min(260,z.width-12)+'px':'',e=$('dmb');if(e.style.maxWidth!=m)e.style.maxWidth=m}
 const jh=jefeHabla();if(jh&&!jhA&&F.E.frase&&F.E.t<F.E.fin)F.calla();jhA=jh;
 F.cuadro(dt,{ver,mode:G.mode=='foe'?'aim':G.mode,suyo:false,b:f,blanca:c&&!c.in?[c.x,0,c.y]:null,tilt:oc?0:D.tilt,yaw:oc?0:D.yaw,cue:{x:o.x,y:o.y,z:o.z},cueVe:false,zona:oc?{left:0,top:0,width:innerWidth,height:innerHeight}:z});
 if(yendo)F.uF.value=Math.min(F.uF.value,Math.max(0,(yendo-T-.15)/.8));else if(T-tw<1.1)F.uF.value=Math.min(F.uF.value,(T-tw)/1);
 if(oc&&window.JF&&JF.R)JF.R.raiz.visible=false}
// ---- la función: un número de baile entero en su sitio, con luz de escena y compás. Al terminar hace una reverencia
const NUM=['rumba','abanicos','tango','cabaret'],DUR=7.86;
function empiezaShow(){const D=DAMA.D,F=DAMA.F,E=F.E,o=NUM.filter(n=>n!=ush&&JEFES.dama.gestos[n]);if(!o.length)return;const n=ush=de(o),x=E.x<0?-.62:.62,sit=LA()?[-1.24,E.z<0?-.75:.75]:[x,-1.84];sh={n,f:'va',t:T+2.6,m:0,c:-1};F.va(F.cerca(...sit),2.2);E.sig=E.t+16;dice('show');tid=20}
function finShow(ya){if(!sh)return;const c=sh.f=='baila';sh=null;tsh=T;if(foco){if(ya)quitaFoco();else foco.v=0}const E=DAMA.F&&DAMA.F.E;if(E){E.sig=E.t+3;if(ya&&c)E.gesto=null}tid=7}
function pasoShow(dt,aim){const D=DAMA.D,E=DAMA.F.E;E.sig=E.t+4;tid=8;if(sh.f=='va'){if(E.meta==null&&!E.gesto&&E.v<.08||T>sh.t){sh.f='baila';sh.t=T;gesto(sh.n,DUR);poneFoco()}return}
 const u=T-sh.t,b=Math.floor(u/.357);if(b!=sh.c){sh.c=b;if(D.G.mode=='aim'&&!jefeHabla()){const k=b%8;if(k==0||k==4)D.snd(74,.16,.07,'sine',46);else if(k==2||k==6)D.snd(1700,.03,.018,'triangle',900);if(k==0||k==3||k==6)D.snd([196,233,262,220][(b>>3)%4],.16,.022,'triangle')}}
 // en cada giro la línea se apaga un instante: el que mira, pierde
 if(aim&&T>tpar){par=T+.55;tpar=T+az(4.6,3.6)}
 if(!sh.m&&u>2.6){sh.m=1;if(!jefeHabla())dice('bailando')}else if(sh.m==1&&u>5.6&&Math.random()<.02){sh.m=2;if(!jefeHabla()&&E.habla<=0)dice('bailando')}
 if(u>DUR||!E.gesto&&u>1){finShow();en(.3,()=>{dice('finShow');gesto(de(['beso','guino','saluda']),2.2)})}}
function poneFoco(){quitaFoco();const D=DAMA.D,H=D.THREE,c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d'),g=x.createRadialGradient(32,32,4,32,32,32);g.addColorStop(0,'#fff');g.addColorStop(.7,'#8a8a8a');g.addColorStop(.86,'#3a3a3a');g.addColorStop(1,'#000');x.fillStyle=g;x.fillRect(0,0,64,64);const t=new H.CanvasTexture(c),c2=document.createElement('canvas');c2.width=4;c2.height=64;const y=c2.getContext('2d'),g2=y.createLinearGradient(0,0,0,64);g2.addColorStop(0,'#777');g2.addColorStop(1,'#000');y.fillStyle=g2;y.fillRect(0,0,4,64);const t2=new H.CanvasTexture(c2),op={color:'#ff5a7a',transparent:true,opacity:0,blending:H.AdditiveBlending,depthWrite:false},a=new H.Mesh(new H.PlaneGeometry(1.7,1.7),new H.MeshBasicMaterial({...op,map:t})),b=new H.Mesh(new H.CylinderGeometry(.16,.72,2.7,20,1,true),new H.MeshBasicMaterial({...op,map:t2,side:H.DoubleSide}));a.rotation.x=-PI/2;a.position.y=-.835;b.position.y=.5;const o=new H.Group();o.add(a,b);D.T3.sc.add(o);foco={o,a,b,t,t2,k:0,v:1}}
function mueveFoco(dt){const E=DAMA.F&&DAMA.F.E;foco.k+=(foco.v-foco.k)*Math.min(1,dt*3.5);if(E){foco.o.position.x=E.x;foco.o.position.z=E.z}foco.o.visible=!!E&&DAMA.D.ver();const l=DAMA.D.calma()?1:1+.12*Math.sin(T*8.8);foco.a.material.opacity=.5*foco.k*l;foco.b.material.opacity=.13*foco.k*l;if(!foco.v&&foco.k<.02||!E)quitaFoco()}
function quitaFoco(){if(!foco)return;const f=foco;foco=null;f.o.parent&&f.o.parent.remove(f.o);for(const m of[f.a,f.b]){m.geometry.dispose();m.material.dispose()}f.t.dispose();f.t2.dispose()}
// lo que hace mientras tanto: chasquea, susurra, se abanica. El susurro apaga la línea por momentos
function ronda(dt,aim,v,d){const G=DAMA.D.G;tid-=dt;const jala=G.pw>.18;if(jala&&!pwA&&aim&&Math.random()<.35&&tid<6&&!jefeHabla()){pwA=1;tid=0}pwA=jala?1:0;
 if((T<sus||v.en)&&aim&&T>tpar){par=T+.6;tpar=T+az(5.6,3.8)}
 if(tid>0||abierta||jefeHabla()||DAMA.F.E.habla>0)return;tid=az(11,6.5);const j=(DAMA.D.run.st||{}).boss,q=Math.random(),habla=()=>j&&JF_[j]&&Math.random()<.45?dice('j_'+j,JF_[j]):dice('ocio');
 if(q<.34){gesto('susurra',3);habla();if(aim){sus=T+5;tpar=T+.7}}else if(q<.66){gesto('chasquea',1.3);DAMA.D.snd(1900,.03,.05,'triangle',700);en(.35,()=>DAMA.D.snd(2100,.03,.05,'triangle',800));habla()}else if(q<.84){gesto(de(['abanica','pelo','mirada']),2.8);if(Math.random()<.5)habla()}else gesto(de(['llama','guino','pelo']),2.4)}
// ---- tratos
function ofrece(){const D=DAMA.D,r=D.run,s=r.st,d=est(),v=d.va,dr=r.dr||[],o=[];
 const T_=Object.keys(D.DRK).filter(k=>TRG[k]!==undefined&&!dr.some(q=>q.id==k)&&!(k=='bilis'&&s.use&&s.use.laser));
 // sin reto de baile: solo trago y dinero. Alterna, y repite si el otro no se puede
 const pt=dr.length<3&&T_.length&&(s.left>=2||s.du),pd=lib()>=100&&!d.di;if(pt&&(d.uo!='trago'||!pd))o.push('trago');if(pd&&(d.uo!='dinero'||!pt))o.push('dinero');
 if(!o.length){v.o='no';return}
 v.k=de(o);v.x=v.k=='trago'?de(T_):v.k=='dinero'?Math.max(20,Math.floor(lib()*.1)):0;v.o='pend';d.uo=v.k;D.snap();
 abierta=1;tAb=T;if(DAMA.F.calla)DAMA.F.calla();v.f_=ent(0,FR[v.k].length-1);gesto(v.k=='trago'?'ofrece':v.k=='baile'?'mano':'pide',3.4);D.snd(523,.12,.04,'triangle');setTimeout(()=>D.snd(784,.16,.035,'triangle'),110)}
const gana=()=>L(st().du?TX.tl:TX.t1),premio1=()=>{const s=st();if(s.du)s.safe=(s.safe||0)+1;else s.left++};
function acepta(){const D=DAMA.D,r=D.run,d=est(),v=d.va;if(!v||v.o!='pend'||D.G.mode!='aim'||DAMA.ocupa)return;abierta=0;
 if(v.k=='baile'){v.o='baile';v.b=0;ta=0;D.snap();dice('siBaile');gesto('mano',2);return}
 v.o='si';d.sv={en:ent(1,2),k:v.k};
 if(v.k=='trago'){r.dr=r.dr||[];r.dr.push({id:v.x,m:1});if(v.x=='sangre')premio1();D.G.bt=null;const K=D.DRK[v.x];D.G.tim=`<img src="a/d_${v.x}.webp" alt="">`;D.toast(K.n,`${v.x=='sangre'?gana():L(TRG[v.x])}. ${L(TX.mesa)}`);D.G.tim='';dice('siTrago');gesto('brinda',2.4);D.snd(1320,.3,.05,'sine');setTimeout(()=>D.snd(1760,.35,.035,'sine'),70)}
 else{r.cash-=v.x;const q=Math.random();d.di={a:v.x,r:q<.45?2:q<.75?1:0};dice('siDinero');gesto('cuenta',1.8);en(1.9,()=>gesto('guarda',1.4));for(let i=0;i<4;i++)setTimeout(()=>D.snd(900+i*140,.04,.05,'square'),i*90)}
 v.q=Math.max(v.q,d.sv.en);D.buzz(12);D.snap();D.hud()}
function rechaza(){const D=DAMA.D,v=est().va;if(!v||v.o!='pend')return;abierta=0;v.o='no';v.en=2;tpar=T+2.5;D.snap();dice('no');gesto('ofendida',3);D.snd(220,.18,.05,'triangle',150)}
// ---- el cobro
function cobra(){const D=DAMA.D,r=D.run,d=est(),v=d.va,k=d.sv.k,w=PARA[k]||{},ids=Object.keys(SV).filter(i=>(k=='leve'?LEVES.includes(i):1)&&i!=d.us&&SV[i].va()),pes=ids.map(i=>w[i]!=null?w[i]:SV[i].w);let x=Math.random()*pes.reduce((a,c)=>a+c,0),id=ids[0]||'latido';for(let i=0;i<ids.length;i++){x-=pes[i];if(x<0){id=ids[i];break}}
 id=DAMA.prSv&&SV[DAMA.prSv].va()?DAMA.prSv:id;const s=SV[id],e=s.hace?s.hace():{};d.sv=null;d.us=id;if(d.ef&&d.ef.id=='palabra')document.body.classList.remove('dm-tacha');if(s.l){quitaNube();d.ef={id,l:s.l,...e}}
 if(id=='perfume')ponNube(e.pk);if(id=='palabra')document.body.classList.add('dm-tacha');if(id=='latido')tl=T+1;
 if(!v.cob&&!v.seg&&Math.random()<.3){v.seg=1;v.o=null;v.q=Math.max(v.q,2);tof=T+9}else v.q=Math.max(v.q,1);
 gesto('cobra',1.8);dice(id);D.snap();D.hud();recibo={id,e,t:T+.55};D.snd(2000,.03,.08,'triangle',600);D.buzz([12,60,30]);for(let i=0;i<7;i++)setTimeout(()=>D.snd(320+(i%2)*60,.03,.05,'square'),560+i*55);setTimeout(()=>D.snd(95,.16,.16,'sine',50),1050)}
const detalle=(id,e)=>{const s=SV[id],D=DAMA.D;return fill(L(e.j&&s.qj||s.q),{n:e.n!=null?(id=='propina'?D.fmt(e.n):e.n):''})},cuanto=n=>n==1?L(TX.nt1):fill(L(TX.nt),{n}),dura=(id,l)=>SV[id].l?cuanto(l||SV[id].l):L(TX[SV[id].d]);
function late(aim){const D=DAMA.D;if(!aim||DAMA.ocupa)return;const g=(f,v)=>{if(!D.calma())D.G.shake=Math.max(D.G.shake||0,v);D.snd(f,.17,.15,'sine',f*.6)};if(lub&&T>lub){lub=0;g(46,.1)}if(T>tl){tl=T+2;lub=T+.24;g(58,.16);D.buzz([14,226,20]);if(T>tpar){par=T+.38;tpar=T+3.4}}}
// la nube de perfume, sobre una tronera
function ponNube(i){quitaNube();const D=DAMA.D,H=D.THREE,r=D.T3.rings&&D.T3.rings[i];if(!r)return;const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d');for(let k=0;k<46;k++){const u=k/46,w=Math.random()*6.283,l=(1-u)*34*Math.sqrt(Math.random()),px=64+Math.cos(w)*l,py=64+Math.sin(w)*l,q=az(22,9),g=x.createRadialGradient(px,py,0,px,py,q),cl=k%5==4?'236,150,170':k%3?'142,28,62':'74,12,38';g.addColorStop(0,`rgba(${cl},${k%5==4?.2:.5})`);g.addColorStop(1,`rgba(${cl},0)`);x.fillStyle=g;x.fillRect(px-q,py-q,q*2,q*2)}
 const t=new H.CanvasTexture(c);t.encoding=H.sRGBEncoding;const m=new H.MeshBasicMaterial({map:t,transparent:true,depthTest:false,depthWrite:false,opacity:.92}),ge=new H.PlaneGeometry(.27,.27),o=new H.Group();for(let k=0;k<6;k++){const q=new H.Mesh(ge,m);q.rotation.x=-PI/2;q.renderOrder=6;q.userData.a=k*1.047;o.add(q)}o.position.set(r.position.x,.07,r.position.z);D.T3.tb.add(o);nube={o,m,ge,t,qt:D.calma()};mueveNube()}
function mueveNube(){const t=nube.qt?0:T;nube.o.children.forEach((q,k)=>{const a=q.userData.a+t*.35,w=k?.048:0;q.rotation.z=a*(k%2?1:-1);q.position.set(Math.cos(a)*w,k*.004,Math.sin(a)*w);q.scale.setScalar((k?.95:1.15)+.1*Math.sin(t*1.3+k*2))})}
function quitaNube(){if(!nube)return;const n=nube;nube=null;n.o.parent&&n.o.parent.remove(n.o);n.ge.dispose();n.m.dispose();n.t.dispose()}
// ---- la interfaz: carta, boleto chico, recibo
const CARA='<img class="dmc-i" src="a/dm_cara.webp" width="224" height="224" alt="">';
function carta(v){const D=DAMA.D,g=v.k=='trago'?`<b>${D.DRK[v.x].n}</b>${v.x=='sangre'?gana():L(TRG[v.x])}. ${L(TX.mesa)}.`:v.k=='baile'?fill(L(TX.gB),{a:gana()}):fill(L(TX.gD),{n:D.fmt(v.x)});
 return`<section class="dmc" role="region" aria-label="${L(TX.region)}"><div class="dmc-f">${CARA}${v.k=='trago'?`<img class="dmc-o" src="a/d_${v.x}.webp" alt="">`:''}<span>Angie</span></div><div class="dmc-t" role="status"><p class="dmc-q">${L(FR[v.k][v.f_||0])}</p><p class="dmc-g">${g}</p><p class="dmc-a">${L(TX.aviso)}</p></div><div class="dmc-b"><button class="btn" data-a="dm:no">${L(TX.no)}</button><button class="btn go" data-a="dm:si">${L(TX.si)}</button></div></section>`}
function papel(q){const s=SV[q.id];return`<section class="dmr${q.v?' ya':''}" role="status" aria-label="${L(TX.serv)}"><h3>${L(TX.serv)}</h3><b>${L(s.n)}</b><p>${detalle(q.id,q.e)}</p><span>${dura(q.id,q.l)}</span><em aria-hidden="true">${L(q.v?TX.curso:TX.cob)}</em><button data-a="dm:ok" aria-label="${L(TX.ok)}"><i aria-hidden="true"></i></button></section>`}
function pinta(k,h=''){if(k===uiK)return;uiK=k;const o=$('dmo');if(!o)return;o.hidden=!k;o.innerHTML=h;document.body.classList.toggle('dm-carta',k[0]=='c'||k[0]=='r')}
function interfaz(aim,v,d){if(b)return;const p=v&&v.o=='pend'&&v.f=='aqui'&&DAMA.on();
 if(recibo&&T>recibo.t+(recibo.v?5:7.5))recibo=null;
 if(p&&abierta)return pinta('c'+v.k+v.x,uiK=='c'+v.k+v.x?'':carta(v));
 if(recibo&&T>=recibo.t){const k='r'+recibo.id+recibo.t;return k==uiK?0:pinta(k,papel(recibo))}
 const e=d.ef&&d.ef.l>0&&SV[d.ef.id]&&SV[d.ef.id].c?d.ef:null,k=p||e?'t'+(p?v.k:'')+(e?e.id+e.l:''):'';if(k==uiK)return;
 pinta(k,k?`<div class="dmt">${e?`<button class="dmt-s" data-a="dm:rec" aria-label="${L(SV[e.id].n)}: ${cuanto(e.l)}. ${L(TX.verS)}"><b>${L(SV[e.id].c)}</b><small>${cuanto(e.l)}</small></button>`:''}${p?`<button class="dmt-o" data-a="dm:ver" aria-label="${L(TX.ver)}"><img src="a/dm_cara.webp" alt=""><span><b>${L(TX.trato)}</b><small>${L(TX[v.k])}</small></span></button>`:''}</div>`:'')}
function toca(x){const d=DAMA.D.run&&DAMA.D.run.dm;if(!d)return;if(x=='si')acepta();else if(x=='no')rechaza();else if(x=='ver'){abierta=1;tAb=T}else if(x=='ok')recibo=null;else if(x=='rec'&&d.ef)recibo={id:d.ef.id,e:d.ef,l:d.ef.l,t:T,v:1};else if(x=='salta')termina(1);else if(x[0]=='p'&&b&&performance.now()-(b.pd||-9e9)>1500)pisa(+x[1])}
// ---- EL BAILE: siete pasos, uno por segundo. Ella muestra, el aro se cierra y tú repites
const NP=7,VAC=1,PRE=2.6,GP=['pasoIzq','giro','pasoDer'],FLE=['M15 5 7 12l8 7','M19 12a7 7 0 1 1-2.2-5.1M17.5 2.8v4.6h-4.6','M9 5l8 7-8 7'],svg=i=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${FLE[i]}"/></svg>`;
function empieza(){const D=DAMA.D,F=DAMA.F,v=est().va;if(++v.b>3){v.o='si';D.snap();return}D.snap();DAMA.ocupa=1;cola=[];const s=[];while(s.length<NP){const p=ent(0,2);if(s.length&&s[s.length-1]==p&&s[s.length-2]==p)continue;s.push(p)}
 b={t:-PRE,s,r:[],g:-1,so:-1,fin:0,qt:D.calma(),re:performance.now()};const E=F.E;F.va(F.cerca(...lejos()),1.9);E.sig=E.t+60;if(D.G.pw)D.G.pw=0;if(window.JF&&JF.calla)JF.calla();document.body.classList.add('dm-baile');
 pinta('b',`<div class="dmd${b.qt?' qt':''}" role="group" aria-label="${L(TX.baile)}"><div class="dmd-h"><span class="dmd-p" role="img">${s.map(()=>'<i></i>').join('')}</span><button class="btn" data-a="dm:salta">${L(TX.salta)}</button></div><div class="dmd-c"><p class="dmd-m" role="status">${L(b.qt?TX.comoQ:TX.como)}</p><div class="dmd-l"><div class="dmd-r"><i class="aro"></i><span></span></div><div class="dmd-n" aria-hidden="true"></div></div><div class="dmd-b">${[0,1,2].map(i=>`<button data-a="dm:p${i}" data-p="${i}">${svg(i)}<span>${L([TX.izq,TX.gir,TX.der][i])}</span></button>`).join('')}</div></div></div>`);
 const o=$('dmo').firstChild;let x0=null;o.addEventListener('pointerdown',e=>{const q=e.target.closest('[data-p]');if(q&&b){e.preventDefault();b.pd=performance.now();pisa(+q.dataset.p);return}if(!e.target.closest('button'))x0=[e.clientX,e.clientY]});o.addEventListener('pointerup',e=>{if(!x0||!b)return;const dx=e.clientX-x0[0],dy=e.clientY-x0[1];x0=null;if(Math.hypot(dx,dy)<26)return;pisa(Math.abs(dx)>Math.abs(dy)?dx<0?0:2:1)});o.addEventListener('pointercancel',()=>x0=null);
 cam0={fov:D.T3.cam.fov,top:document.querySelector('.dmd-c').getBoundingClientRect().top}}
const VEN=()=>b.qt?.42:.34;
function pisa(p){if(!b||b.fin||b.t<-.45)return;const n=performance.now();if(n-(b.ul||0)<130)return;b.ul=n;const t=b.t+Math.min(.05,(n-b.re)/1000),i=Math.max(0,Math.min(NP-1,Math.round(t/VAC)));const q=document.querySelector(`.dmd-b [data-p="${p}"]`);if(q){q.classList.remove('to');void q.offsetWidth;q.classList.add('to')}
 if(b.r[i]!=null||Math.abs(t-i*VAC)>VEN())return;juzga(i,p==b.s[i]?1:0)}
function juzga(i,ok){const D=DAMA.D;b.r[i]=ok;const e=document.querySelectorAll('.dmd-p i')[i];if(e)e.className=ok?'si':'no';const h=document.querySelector('.dmd-p');h&&h.setAttribute('aria-label',fill(L(TX.fin),{n:b.r.filter(q=>q).length}));msj(L(ok?TX.b1:TX.b0),ok?'si':'no');if(ok){D.snd(660+b.s[i]*110,.14,.07,'triangle');setTimeout(()=>D.snd(990+b.s[i]*165,.16,.05,'triangle'),60);D.buzz(10)}else D.snd(150,.16,.07,'sawtooth',90)}
function msj(t,c){const m=document.querySelector('.dmd-m');if(!m)return;m.textContent=t;m.className='dmd-m';void m.offsetWidth;m.className='dmd-m '+c}
function baila(dt,G){const D=DAMA.D;if(G.mode!='aim')return termina(1);if(!D.ver()||!D.libreOv())return;b.t+=dt;b.re=performance.now();const t=b.t;
 if(b.fin){if(t>b.fin)termina(0);return}
 const g=Math.floor((t+.16)/VAC);if(g>b.g&&g<NP&&t>-.2){b.g=g;gesto(GP[b.s[g]],.72)}
 const m=Math.floor(t/VAC*2+4);if(t>-2&&m>b.so&&t<NP*VAC){b.so=m;m%2?D.snd(2400,.02,.018,'square'):D.snd(82,.13,.11,'sine',50)}
 for(let i=0;i<NP;i++)if(b.r[i]==null&&t>i*VAC+VEN())juzga(i,0);
 let i=0;while(i<NP&&b.r[i]!=null)i++;const c=$('dmo').querySelector('.dmd-r');if(c){const f=i*VAC-t;if(i!=b.vi){b.vi=i;c.querySelector('span').innerHTML=i<NP?svg(b.s[i]):'';$('dmo').querySelector('.dmd-n').innerHTML=b.s.slice(i+1,i+3).map(q=>`<i>${svg(q)}</i>`).join('');document.querySelectorAll('.dmd-b button').forEach((q,k)=>q.classList.toggle('es',i<NP&&k==b.s[i]))}
  const cer=Math.abs(f)<VEN();c.classList.toggle('ya',cer&&i<NP);if(!b.qt)c.firstChild.style.transform=`scale(${(1+Math.max(0,Math.min(.62,f*.62))).toFixed(3)})`;c.firstChild.style.opacity=i<NP&&f<1.02?1:0}
 if(i>=NP&&t>(NP-1)*VAC+.55){const n=b.r.filter(q=>q).length,ok=n>=5;b.fin=t+2;b.n=n;gesto('final',1.9);msj(`${n==NP?L(TX.perf):fill(L(TX.fin),{n})+'.'} ${ok?gana()+(n==NP?', '+L(TX.tz2):''):L(TX.nada)}`,ok?'si gr':'no gr');$('dmo').firstChild.classList.add('fin');if(ok)S('win');else S('bad')}}
// salta=1: se fue antes de acabar. Cuenta como un no amable: ni premio ni servicio
function termina(salta){if(!b)return;const D=DAMA.D,r=D.run,d=est(),v=d.va,n=b.n,fin=!!b.fin;sueltaCam();if(!v)return;if(!fin){v.o='no';dice('ignora')}else{const ok=n>=5;v.o='si';if(ok)premio1();if(n==NP)r.tz+=2;d.sv={en:ent(1,2),k:ok?'baile':'leve'};v.q=Math.max(v.q,d.sv.en);dice(ok?'bien':'mal');gesto(ok?'aplaude':'rie',2)}ta=0;if(D.G.mode=='aim'){D.snap();D.hud()}}
function sueltaCam(){const D=DAMA.D,F=DAMA.F;DAMA.ocupa=0;b=null;document.body.classList.remove('dm-baile');if(uiK=='b')pinta('');D.T3.tb.visible=true;if(cam0){D.T3.cam.fov=cam0.fov;cam0=null}D.fit();if(F&&F.E)F.E.sig=F.E.t+2.5}
// de frente y de cuerpo entero, desde el lado de la mesa. La mesa queda detrás de la cámara
function camara(){if(!b||!cam0)return;const D=DAMA.D,c=D.T3.cam,W=innerWidth,H=innerHeight,la=LA(),p=lejos(),u=b.qt?1:Math.min(1,(b.t+PRE)/1.7),z=1-Math.pow(1-u,3),pie=Math.max(H*.42,cam0.top)-4,cab=Math.min(74,H*.1),ppm=(pie-cab)/2.06,d=(la?3.05:Math.min(5.4,H/(.8905*ppm)))*(1.2-.2*z),a=(1-z)*.5+(b.qt?0:Math.sin(T*.5)*.05)+(la?PI/2:0);D.T3.tb.visible=false;D.T3.cue.visible=false;
 c.fov=48;c.position.set(p[0]+Math.sin(a)*d,.42,p[1]+Math.cos(a)*d);c.lookAt(p[0],.1,p[1]);c.aspect=W/H;c.clearViewOffset();la?c.setViewOffset(W,H,W*.2,0,W,H):c.setViewOffset(W,H,0,H/2-(cab+pie)/2,W,H);c.updateProjectionMatrix();c.updateMatrixWorld()}
let tec=0;function teclas(){if(tec)return;tec=1;addEventListener('keydown',e=>{if(!b)return;const p={ArrowLeft:0,ArrowUp:1,ArrowDown:1,ArrowRight:2}[e.key];if(p!=null){e.preventDefault();e.stopImmediatePropagation();if(!e.repeat)pisa(p)}else if(e.key=='Escape'){e.preventDefault();e.stopImmediatePropagation();termina(1)}else if(e.key!='Tab'&&!(e.target&&e.target.tagName=='BUTTON'))e.stopImmediatePropagation()},true)}
})();
