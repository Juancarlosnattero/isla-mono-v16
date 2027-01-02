/* =========================================================
   INTERACCIONES DE ESCENA (8 VERBOS SCUMM) E INVENTARIO
   ========================================================= */

function interactWithTarget(target, wx, wy) {
  const v = state.currentVerb;
  const activeId = state.activeId;
  const otherId = activeId === "male" ? "female" : "male";
  const id = target.id;
  const name = target.name;

  // ===== VERBO: MOVERSE =====
  if (v === "Moverse") {
    if (id === "escaleras") {
      tryEnterCabinStairs();
      return;
    }
    if (id === "mastil") {
      commandLeaderWalk(target.walkTo.x, target.walkTo.y, () => {
        if (typeof enterCofaMastil === "function") enterCofaMastil();
      }, true, true);
      return;
    }
    if (id === "escaleras_subir") {
      commandLeaderWalk(target.walkTo.x, target.walkTo.y, () => {
        getActiveChar().facing = -1;
        transitionToScene("deck");
      }, true, true);
      return;
    }
    if (id === "ir_popa") {
      commandLeaderWalk(target.walkTo.x, target.walkTo.y, () => {
        getActiveChar().facing = -1;
        transitionToScene("popa");
      }, true, true);
      return;
    }
    if (id === "volver_cubierta") {
      commandLeaderWalk(target.walkTo.x, target.walkTo.y, () => {
        getActiveChar().facing = 1;
        transitionToScene("deck", "fromPopa");
      }, true, true);
      return;
    }
    if (id === "escaleras_bodega") {
      commandLeaderWalk(target.walkTo.x, target.walkTo.y, () => {
        getActiveChar().facing = 1;
        transitionToScene("bodega");
      }, true, true);
      return;
    }
    if (id === "escaleras_popa") {
      commandLeaderWalk(target.walkTo.x, target.walkTo.y, () => {
        getActiveChar().facing = -1;
        transitionToScene("popa", "fromBodega");
      }, true, true);
      return;
    }
    if (id === "puerta_bodega") {
      commandLeaderWalk(target.walkTo.x, target.walkTo.y, () => {
        getActiveChar().facing = 1;
        transitionToScene("calavera");
      }, true, true);
      return;
    }
    if (id === "volver_bodega") {
      commandLeaderWalk(target.walkTo.x, target.walkTo.y, () => {
        getActiveChar().facing = -1;
        transitionToScene("bodega", "fromCalavera");
      }, true, true);
      return;
    }
    if (id === "puerta_calavera") {
      tryInteractSkullDoor(false);
      return;
    }
    if (id === "puerta_batcueva") {
      commandLeaderWalk(target.walkTo.x, target.walkTo.y, () => {
        if (state.batcuevaUnlocked) {
          SFX.click();
          if (typeof openBatcuevaScene === "function") openBatcuevaScene();
          return;
        }
        SFX.click();
        runSequence([{ who: activeId, text: "Vaya, es un código numérico" }], () => {
          openBatcuevaKeypadModal(activeId);
        });
      }, false, true);
      return;
    }
    commandLeaderWalk(wx, wy);
    return;
  }

  // ===== VERBO: MIRAR (OBSERVAR) =====
  if (v === "Mirar") {
    state.verbLocked = false;
    clearSelectedItem();
    if (id === "radiocassette") {
      commandLeaderWalk(target.walkTo.x, target.walkTo.y, () => {
        getActiveChar().facing = 1;
        openRadioCassetteMenu("Mirar");
      }, false, true);
      return;
    }
    if (id === "puerta_bodega") {
      runSequence([{ who: activeId, text: "Una robusta puerta de madera en la pared de la bodega. Lleva a otra sección del barco." }]);
      return;
    }
    if (id === "espada_madera") {
      runSequence([{
        who: activeId,
        text: !state.espadaIceMelted
          ? "Una espada de madera clavada en un enorme bloque de hielo macizo junto a la hamaca de Pirata Paco. ¡Está congelada a conciencia y no se puede sacar a mano!"
          : "Una espada de madera tallada apoyada junto a la hamaca de Pirata Paco. ¡Ya está libre del hielo y lista para un buen duelo pirata!"
      }]);
      return;
    }
    if (id === "volver_bodega") {
      runSequence([{ who: activeId, text: "La puerta para volver a la bodega de los barriles de grog." }]);
      return;
    }
    if (id === "jarra_pony") {
      runSequence([{ who: activeId, text: "Una jarra de la mítica taberna El Pony Pisador" }], () => {
        if (typeof openJarraPonyMenu === "function") openJarraPonyMenu("jarra");
      });
      return;
    }
    if (id === "laud_pony") {
      runSequence([{ who: activeId, text: "Oh, un laud con el logo de la taverna El Pony Pisador" }], () => {
        if (typeof openJarraPonyMenu === "function") openJarraPonyMenu("laud");
      });
      return;
    }
    if (id === "guardia_fregona") {
      runSequence([{
        who: activeId,
        text: state.guardMopping
          ? "Está completamente absorto pasando la fregona sobre el charco de lágrimas. ¡No aparta la vista del suelo!"
          : "Un pirata enorme y fortachón con una fregona en la mano, vigilando la Puerta de la Calavera y obsesionado con tener el suelo seco."
      }]);
      return;
    }
    if (id === "puerta_calavera") {
      runSequence([{
        who: activeId,
        text: state.skullDoorOpen
          ? "¡La Puerta de la Calavera está abierta! Un resplandor dorado sale de su interior."
          : !state.guardMopping
            ? "Una imponente puerta cerrada con una calavera tallada... pero ese pirata forzudo con fregona nos impide el paso."
            : "Una pesada puerta cerrada con llave y una enorme calavera tallada en el centro. ¡Necesita la llave de Paco!"
      }]);
      return;
    }
    if (id === "tablon") {
      inspectLoosePlankAction();
      return;
    }
    if (id === "puerta_batcueva") {
      runSequence([{
        who: activeId,
        text: state.batcuevaUnlocked
          ? "La pesada puerta de hierro está abierta. ¡Unas escaleras oscuras bajan hacia la batcueva!"
          : "Una enorme puerta de hierro remachado con un teclado numérico. Encima hay un cartel que pone: «Acceso secreto a la batcueva»."
      }]);
      return;
    }
    if (id === "estanteria") {
      commandLeaderWalk(target.walkTo.x, target.walkTo.y, () => {
        openBookshelfMenu();
      }, false, true);
      return;
    }
    if (id === "loro") {
      commandLeaderWalk(target.walkTo.x, target.walkTo.y, () => {
        SFX.parrotSquawk();
        runSequence([
          { who: activeId, text: "Un loro verde metido en una jaula dorada. Me mira la mano con demasiada hambre..." }
        ]);
      }, false, true);
      return;
    }
    if (id === "pluma") {
      runSequence([{ who: activeId, text: "Una elegante pluma blanca sobre la mesa del capitán. Puedo cogerla... ¡y seguro que hace unas cosquillas tremendas!" }]);
      return;
    }
    if (id === "tintero") {
      runSequence([{ who: activeId, text: "Un tintero de cristal oscuro lleno de tinta. También puedo cogerlo." }]);
      return;
    }
    if (id === "cuadro_perros_poker") {
      runSequence([{ who: activeId, text: "Oh, unos perros jugando a poker" }]);
      return;
    }
    if (id === "mesa_capitan") {
      const extra = (!state.taken.pluma || !state.taken.tintero)
        ? " Encima hay un mapa, una vela... ¡y útiles de escritura!"
        : " Encima quedan el mapa náutico y la vela parpadeando.";
      runSequence([{ who: activeId, text: "El escritorio de roble del capitán." + extra }]);
      return;
    }
    if (id === "escaleras_subir") {
      runSequence([{ who: activeId, text: "Las escaleras de madera para volver a subir a la cubierta del barco." }]);
      return;
    }
    if (id === "ir_popa") {
      runSequence([{ who: activeId, text: "Si seguimos hacia la izquierda llegaremos a la popa del barco." }]);
      return;
    }
    if (id === "volver_cubierta") {
      runSequence([{ who: activeId, text: "El paso hacia la derecha lleva de vuelta a la cubierta principal." }]);
      return;
    }
    if (id === "escaleras_bodega") {
      runSequence([{ who: activeId, text: "Unas escaleras empinadas que bajan a la bodega. ¡Desde aquí arriba huele a grog!" }]);
      return;
    }
    if (id === "escaleras_popa") {
      runSequence([{ who: activeId, text: "Las escaleras para subir de vuelta a la popa del barco." }]);
      return;
    }
    if (id === "farol_popa") {
      runSequence([{ who: activeId, text: "Un farol de latón que ilumina la popa con luz cálida." }]);
      return;
    }
    if (id === "barriles_grog" || id === "barriles_grog_d") {
      runSequence([{ who: activeId, text: "Decenas de barriles de grog apilados hasta el techo. Huele a ron especiado y queroseno pirata." }]);
      return;
    }
    if (id === "grumetillo_cerveza") {
      runSequence([{ who: activeId, text: "Un grumetillo vestido de marinero disfrutando de una enorme jarra de cerveza espumosa." }]);
      return;
    }
    if (id === "grumetillo_lechuga") {
      runSequence([{ who: activeId, text: "Un grumetillo vestido de marinero comiéndose un plato de lechuga fresca con total concentración." }]);
      return;
    }
    if (id === "garrapata") {
      runSequence([{
        who: activeId,
        text: state.garrapataBribed
          ? "Pirata Garrapata está feliz admirando su moneda de oro y nos deja pasar."
          : "Es el Pirata Garrapata, fregando la entrada de la escotilla con mucha mala leche."
      }]);
      return;
    }
    if (id === "pourata") {
      runSequence([{ who: activeId, text: "Pourata, con su pañuelo de calavera, sus gafas y ese reluciente garfio." }]);
      return;
    }
    if (id === "vaso_gracia") {
      runSequence([{ who: activeId, text: "Un vaso reutilizable de plástico de las Fiestas de Gràcia. ¡Qué joya fiestera, me lo puedo llevar!" }]);
      return;
    }
    if (id === "ojo_buey") {
      lookThroughPortholeSequence();
      return;
    }
    if (id === "vela") {
      candleBurnSequence();
      return;
    }
    if (id === "cama_capitan") {
      runSequence([{ who: activeId, text: "La cama del capitán... ¡está repleta de peluches y hay dos marionetas muy sospechosas encima!" }]);
      return;
    }
    if (id === "marioneta_chico") {
      runSequence([{ who: activeId, text: "Una marioneta de bardo barbudo con boina verde con pluma, capa roja y laúd. ¡Se parece muchísimo a alguien!" }]);
      return;
    }
    if (id === "marioneta_chica") {
      runSequence([{ who: activeId, text: "Una marioneta de tavernera pelirroja con vestido verde, delantal blanco y una jarra de cerveza espumosa." }]);
      return;
    }
    if (id === "grifo_grog") {
      runSequence([{
        who: activeId,
        text: state.grogTapOpen
          ? "El grifo está abierto y el grog verde sigue fundiendo los tablones del suelo."
          : "Un enorme barril de grog con un reluciente grifo de latón. ¡Se puede abrir!"
      }]);
      return;
    }
    if (id === "hamaca") {
      runSequence([{
        who: activeId,
        text: state.hammockGivenGrog
          ? "Pirata Paco está en la gloria en su hamaca con camisa hawaiana después de beberse su trago de grog."
          : state.hammockAwake
            ? "Pirata Paco ya está despierto en su hamaca, con camisa de flores rojas y ganas de un buen trago de grog."
            : "Un pirata con camisa hawaiana echándose una siesta legendaria en su hamaca en popa. Tal vez unas cosquillas en la nariz con una pluma lo despierten..."
      }]);
      return;
    }
    if (id === "cofre") {
      runSequence([{
        who: activeId,
        text: state.chestOpened
          ? "Un cofre ya abierto. Solo escondía aquella solitaria moneda."
          : "Un cofre cerrado con un gran candado. Seguro que se abre con una llave."
      }]);
      return;
    }
    if (id === "barril") {
      runSequence([{
        who: activeId,
        text: state.barrelOpen
          ? "El barril ya está abierto y sin su tesoro rojiblanco."
          : "Un barril de grog sospechosamente cerrado. Habría que abrirlo."
      }]);
      return;
    }
    if (id === "escaleras") {
      runSequence([{
        who: activeId,
        text: state.garrapataBribed
          ? "¡El paso está libre! Estas escaleras llevan a la habitación del capitán."
          : "Bajan a la habitación del capitán, pero el Pirata Garrapata está fregando en medio."
      }]);
      return;
    }
    if (activeId === "female" && id === "male") {
      const maleName = (state.chars.male && state.chars.male.name) || name;
      runSequence([{ who: activeId, text: `Vaya ejemplar más lamentable de ${maleName}` }]);
      return;
    }
    runSequence([{ who: activeId, text: `Parece un buen ejemplar de ${name.toLowerCase()}.` }]);
    return;
  }

  // ===== VERBO: DAR (OBJETO DEL INVENTARIO A UN PERSONAJE) =====
  if (v === "Dar") {
    if (!state.selectedItem) {
      SFX.nope();
      runSequence([{ who: activeId, text: "Primero selecciona un objeto del inventario para poder dárselo." }]);
      return;
    }
    const givenItem = { ...state.selectedItem };
    state.verbLocked = false;
    clearSelectedItem();
    highlightVerbButton("Moverse");

    // Nunca regalar el pollo de goma a nadie
    if (givenItem.id === "pollo") {
      SFX.chicken();
      runSequence([
        { who: "male", text: "No pienso darle mi pollo. Es mío" }
      ]);
      return;
    }

    if ((givenItem.id === "radiocassete" || givenItem.id === "cinta_temazos") && id === "radiocassette") {
      state.selectedItem = givenItem;
      state.currentVerb = "Usar";
      interactWithTarget(target, wx, wy);
      return;
    }

    if (givenItem.id === "botella_ron" && (id === "male" || id === "female" || id === "self" || id === "espada_madera")) {
      state.selectedItem = givenItem;
      state.currentVerb = "Usar";
      interactWithTarget(target, wx, wy);
      return;
    }

    if (id === "garrapata") {
      const walkSpot = state.garrapataBribed ? GARRAPATA_NPC.idleWalkTo : GARRAPATA_NPC.scrubWalkTo;
      commandLeaderWalk(walkSpot.x, walkSpot.y, () => {
        getActiveChar().facing = -1;
        if (givenItem.id === "garfio_grog") {
          SFX.nope();
          runSequence([
            { who: activeId, text: "¿Quieres un trago de grog del garfio, Pirata Garrapata?" },
            { who: "garrapata", text: "Yo no bebo ese veneno", duration: 2200 }
          ]);
        } else if (givenItem.id === "boina") {
          removeItem("boina");
          state.garrapataBribed = true;
          state.garrapataJoined = true;
          SFX.treasureFanfare();
          const finishJoin = () => {
            syncCharacterUI();
            showToast("El pirata garrapata se ha unido a tu tripulación");
            runSequence([
              { who: "garrapata", text: "¡Mi boina! ¡Ahora sí parezco un capitán de verdad! El pirata garrapata se ha unido a tu tripulación.", duration: 3600 }
            ]);
          };
          if (typeof playCinematicVideo === "function") {
            playCinematicVideo(GARRAPATA_NPC.joinVideoSrc, finishJoin);
          } else {
            finishJoin();
          }
        } else if (givenItem.id === "moneda" && !state.garrapataBribed) {
          removeItem("moneda");
          state.garrapataBribed = true;
          SFX.coinClink();
          setTimeout(() => SFX.treasureFanfare(), 160);
          spawnPickupSparkles(GARRAPATA_NPC.scrubX, GARRAPATA_NPC.scrubY - 55, false);
          runSequence([
            { who: activeId, text: "Toma esta moneda de oro, Pirata Garrapata. ¿Nos dejas pasar?" },
            {
              who: "garrapata",
              text: "¡Ooh, una moneda reluciente! Dejo de fregar ahora mismo... ¡Paso libre hacia la habitación del capitán!",
              duration: 3200
            }
          ], () => {
            showToast("★ ¡Paso libre! Haz clic en las escaleras para bajar a la Habitación del Capitán ★");
          });
        } else {
          SFX.nope();
          runSequence([
            { who: activeId, text: `¿Quieres ${givenItem.name.toLowerCase()}, Pirata Garrapata?` },
            { who: "garrapata", text: "No me interesa", duration: 1900 }
          ]);
        }
      }, false, true);
      return;
    }

    if (id === "pourata") {
      commandLeaderWalk(POURATA_NPC.walkTo.x, POURATA_NPC.walkTo.y, () => {
        getActiveChar().facing = -1;
        if (givenItem.id === "garfio_grog") {
          if (state.hammockGivenGrog && !state.hookReturnedToPourata) {
            startPourataConversation();
          } else {
            SFX.nope();
            runSequence([
              { who: activeId, text: "¿Quieres probar este grog en tu garfio, Pourata?" },
              { who: "pourata", text: "Yo no bebo ese veneno", duration: 2200 }
            ]);
          }
        } else if (givenItem.id === "garfio") {
          runSequence([
            { who: activeId, text: "Toma tu garfio, Pourata..." },
            { who: "pourata", text: "Quédatelo un poco más, escoria. ¡Yo tengo prisa cero!" }
          ]);
        } else if (givenItem.id === "abrelatas_garfios") {
          removeItem("abrelatas_garfios");
          state.pourataJoined = true;
          SFX.treasureFanfare();
          spawnPickupSparkles(POURATA_NPC.x, POURATA_NPC.y - 60, false);
          const finishJoin = () => {
            syncCharacterUI();
            showToast("El pirata Pourata se une a tu tripulación");
            runSequence([
              { who: "pourata", text: "¡Un abrelatas para garfios! ¡Al fin podré abrir las latas de grog en conserva! El pirata Pourata se une a tu tripulación.", duration: 3600 }
            ]);
          };
          if (typeof playCinematicVideo === "function" && POURATA_NPC.joinVideoSrc) {
            playCinematicVideo(POURATA_NPC.joinVideoSrc, finishJoin);
          } else {
            finishJoin();
          }
        } else {
          runSequence([
            { who: activeId, text: `¿Te interesa ${givenItem.name.toLowerCase()}, Pourata?` },
            { who: "pourata", text: "Guárdatelo, escoria.", duration: 1800 }
          ]);
        }
      }, false, true);
      return;
    }

    if (id === "hamaca") {
      if (givenItem.id === "garfio_grog") {
        giveHookGrogToHammockSequence();
        return;
      }
      if (givenItem.id === "pluma") {
        wakeHammockWithFeatherSequence();
        return;
      }
      if (givenItem.id === "cinta_temazos" || givenItem.id === "radiocassete") {
        commandLeaderWalk(HAMMOCK_NPC.walkTo.x, HAMMOCK_NPC.walkTo.y, () => {
          getActiveChar().facing = -1;
          state.hammockAwake = true;
          state.pacoJoined = true;
          state.temazosUnlocked = true;
          if (givenItem.id === "cinta_temazos") removeItem("cinta_temazos");
          SFX.treasureFanfare();
          const finishJoin = () => {
            syncCharacterUI();
            showToast("El pirata Paco se une a tu tripulación");
            runSequence([
              { who: "hamaca", text: "¡VAYA TEMAZOS! ¡Con esta música me apunto al motín! El pirata Paco se une a tu tripulación.", duration: 3600 }
            ]);
          };
          if (typeof playCinematicVideo === "function") {
            playCinematicVideo(HAMMOCK_NPC.joinVideoSrc, finishJoin);
          } else {
            finishJoin();
          }
        }, false, true);
        return;
      }
      commandLeaderWalk(HAMMOCK_NPC.walkTo.x, HAMMOCK_NPC.walkTo.y, () => {
        getActiveChar().facing = -1;
        if (!state.hammockAwake) {
          runSequence([
            { who: activeId, text: `Oye, ¿quieres ${givenItem.name.toLowerCase()}?` },
            { who: "hamaca", text: "Zzz... (ni se inmuta)", duration: 1900 }
          ]);
        } else if (!state.hammockGivenGrog) {
          runSequence([
            { who: activeId, text: `¿Te sirve ${givenItem.name.toLowerCase()}, Paco?` },
            { who: "hamaca", text: "No quiero eso... ¡Lo que necesito es un buen trago de grog!" }
          ]);
        } else {
          runSequence([
            { who: activeId, text: `¿Quieres ${givenItem.name.toLowerCase()}, Paco?` },
            { who: "hamaca", text: "No gracias, con aquel trago de grog ya soy el pirata más feliz de los siete mares." }
          ]);
        }
      }, false, true);
      return;
    }

    if (id === "grumetillo_cerveza") {
      commandLeaderWalk(BODEGA_NPCS.cerveza.walkTo.x, BODEGA_NPCS.cerveza.walkTo.y, () => {
        getActiveChar().facing = 1;
        if (givenItem.id === "garfio_grog") {
          SFX.nope();
          runSequence([
            { who: activeId, text: "¿Te apetece un trago de grog de este garfio?" },
            { who: "cerveza", text: "Yo no bebo ese veneno", duration: 2200 }
          ]);
        } else if (givenItem.id === "birrete_estudiante") {
          removeItem("birrete_estudiante");
          const finishJoin = () => {
            state.cesarJoined = true;
            SFX.treasureFanfare();
            spawnPickupSparkles(BODEGA_NPCS.cerveza.x + 86, BODEGA_NPCS.cerveza.y + 80, false);
            syncCharacterUI();
            showToast("El grumete Cesar se une a tu tripulación");
            runSequence([
              { who: "cerveza", text: "¡Un birrete de estudiante! ¡Ahora sí puedo dar cátedra de geopolítica birra en mano! El grumete Cesar se une a tu tripulación.", duration: 3800 }
            ]);
          };
          if (typeof playCinematicVideo === "function" && BODEGA_NPCS.cerveza.joinVideoSrc) {
            playCinematicVideo(BODEGA_NPCS.cerveza.joinVideoSrc, finishJoin);
          } else {
            finishJoin();
          }
        } else {
          runSequence([
            { who: activeId, text: `¿Te interesa ${givenItem.name.toLowerCase()}?` },
            { who: "cerveza", text: "Si no es otra jarra de cerveza bien fría, ¡quédatelo!", duration: 2200 }
          ]);
        }
      }, false, true);
      return;
    }

    if (id === "grumetillo_lechuga") {
      commandLeaderWalk(BODEGA_NPCS.lechuga.walkTo.x, BODEGA_NPCS.lechuga.walkTo.y, () => {
        getActiveChar().facing = 1;
        if (givenItem.id === "garfio_grog") {
          SFX.nope();
          runSequence([
            { who: activeId, text: "¿Quieres un trago de grog?" },
            { who: "lechuga", text: "Yo no bebo ese veneno", duration: 2200 }
          ]);
        } else if (givenItem.id === "sazonador_lechugas") {
          removeItem("sazonador_lechugas");
          const finishJoin = () => {
            state.pirartiJoined = true;
            SFX.treasureFanfare();
            spawnPickupSparkles(BODEGA_NPCS.lechuga.x + 86, BODEGA_NPCS.lechuga.y + 80, false);
            syncCharacterUI();
            showToast("El pirata PirArti se une a tu tripulación");
            runSequence([
              { who: "lechuga", text: "¡Un sazonador para lechugas! ¡Por fin un capitán con buen gusto! El pirata PirArti se une a tu tripulación.", duration: 3600 }
            ]);
          };
          if (typeof playCinematicVideo === "function" && BODEGA_NPCS.lechuga.joinVideoSrc) {
            playCinematicVideo(BODEGA_NPCS.lechuga.joinVideoSrc, finishJoin);
          } else {
            finishJoin();
          }
        } else {
          runSequence([
            { who: activeId, text: `¿Quieres ${givenItem.name.toLowerCase()}?` },
            { who: "lechuga", text: "¿Eso lleva calorías? Mejor sigo con mi plato de lechuga fresca.", duration: 2200 }
          ]);
        }
      }, false, true);
      return;
    }

    if (id === "guardia_fregona") {
      commandLeaderWalk(Math.min(state.guardX - 92, 608), 444, () => {
        getActiveChar().facing = state.guardX >= getActiveChar().x ? 1 : -1;
        if (givenItem.id === "camara_fotos") {
          removeItem("camara_fotos");
          const afterJoinVideo = () => {
            state.piratuxJoined = true;
            SFX.treasureFanfare();
            if (typeof syncCharacterUI === "function") syncCharacterUI();
            showToast("PiraTux se ha unido a tu tripulación");
            runSequence([
              { who: "guardia", text: "¡Una cámara de fotos de juguete! ¡Adiós fregona, hola fotoperiodismo pirata! ¡Me uno a tu tripulación!", duration: 4200 }
            ]);
          };
          if (typeof playCinematicVideo === "function" && typeof GUARD_NPC.joinVideoSrc === "string") {
            playCinematicVideo(GUARD_NPC.joinVideoSrc, afterJoinVideo);
          } else {
            afterJoinVideo();
          }
        } else if (givenItem.id === "garfio_grog") {
          SFX.nope();
          runSequence([
            { who: activeId, text: "¿Te apetece un trago de grog, grandullón?" },
            { who: "guardia", text: "Yo no bebo ese veneno", duration: 2200 }
          ]);
        } else if (state.guardMopping) {
          runSequence([
            { who: activeId, text: `Oye, ¿te interesa ${givenItem.name.toLowerCase()}?` },
            { who: "guardia", text: "¡Ahora no me distraigas! ¡Tengo que limpiar este maldito charco de agua!", duration: 2400 }
          ]);
        } else {
          runSequence([
            { who: activeId, text: `¿Te interesa ${givenItem.name.toLowerCase()}?` },
            { who: "guardia", text: "No quiero nada. Tengo el suelo seco, que siga así", duration: 2300 }
          ]);
        }
      }, false, true);
      return;
    }

    if (id === otherId) {
      if (givenItem.id === "garfio_grog") {
        SFX.nope();
        runSequence([
          { who: activeId, text: "¿Quieres un sorbito de grog del garfio?" },
          { who: otherId, text: "Yo no bebo ese veneno", duration: 2200 }
        ]);
      } else {
        runSequence([
          { who: activeId, text: `Toma, guárdame ${givenItem.name.toLowerCase()}.` },
          { who: otherId, text: otherId === "female" ? "¿Qué? ¡Llévalo tú, que ya tenemos inventario compartido!" : "¡Si compartimos bolsillo, capitana!" }
        ]);
      }
      return;
    }

    SFX.nope();
    runSequence([{ who: activeId, text: `No puedo darle ${givenItem.name.toLowerCase()} a ${name.toLowerCase()}.` }]);
    return;
  }

  // ===== VERBO: ABRIR =====
  if (v === "Abrir") {
    if (id === "puerta_bodega") {
      commandLeaderWalk(target.walkTo.x, target.walkTo.y, () => {
        getActiveChar().facing = 1;
        transitionToScene("calavera");
      }, true, true);
      return;
    }
    if (id === "volver_bodega") {
      commandLeaderWalk(target.walkTo.x, target.walkTo.y, () => {
        getActiveChar().facing = -1;
        transitionToScene("bodega", "fromCalavera");
      }, true, true);
      return;
    }
    if (id === "puerta_calavera") {
      tryInteractSkullDoor(false);
      return;
    }
    if (id === "puerta_batcueva") {
      commandLeaderWalk(target.walkTo.x, target.walkTo.y, () => {
        if (state.batcuevaUnlocked) {
          SFX.click();
          if (typeof openBatcuevaScene === "function") openBatcuevaScene();
          return;
        }
        SFX.click();
        runSequence([{ who: activeId, text: "Vaya, es un código numérico" }], () => {
          openBatcuevaKeypadModal(activeId);
        });
      }, false, true);
      return;
    }
    if (id === "ojo_buey") {
      lookThroughPortholeSequence();
      return;
    }
    if (id === "vela") {
      candleBurnSequence();
      return;
    }
    if (id === "radiocassette") {
      commandLeaderWalk(target.walkTo.x, target.walkTo.y, () => {
        getActiveChar().facing = 1;
        openRadioCassetteMenu("Abrir");
      }, false, true);
      return;
    }
    if (id === "barril") {
      openBarrelAction();
      return;
    }
    if (id === "grifo_grog") {
      openGrogTapAction();
      return;
    }
    if (id === "cofre") {
      openChestWithKeyAction();
      return;
    }
    if (id === "tablon") {
      inspectLoosePlankAction();
      return;
    }
    if (id === "escaleras") {
      tryEnterCabinStairs();
      return;
    }
    if (id === "escaleras_subir") {
      commandLeaderWalk(target.walkTo.x, target.walkTo.y, () => transitionToScene("deck"), true, true);
      return;
    }
    if (id === "ir_popa") {
      commandLeaderWalk(target.walkTo.x, target.walkTo.y, () => transitionToScene("popa"), true, true);
      return;
    }
    if (id === "volver_cubierta") {
      commandLeaderWalk(target.walkTo.x, target.walkTo.y, () => transitionToScene("deck", "fromPopa"), true, true);
      return;
    }
    if (id === "escaleras_bodega") {
      commandLeaderWalk(target.walkTo.x, target.walkTo.y, () => transitionToScene("bodega"), true, true);
      return;
    }
    if (id === "escaleras_popa") {
      commandLeaderWalk(target.walkTo.x, target.walkTo.y, () => transitionToScene("popa", "fromBodega"), true, true);
      return;
    }
    if (id === "barriles_grog" || id === "barriles_grog_d") {
      state.verbLocked = false;
      SFX.nope();
      runSequence([{ who: activeId, text: "Esos barriles están sellados, pero el de delante tiene un grifo de latón que sí se puede abrir." }]);
      return;
    }
    if (id === "loro") {
      state.verbLocked = false;
      SFX.parrotSquawk();
      runSequence([{ who: activeId, text: "¡Ni hablar! No quiero acabar como Pourata." }]);
      return;
    }
    state.verbLocked = false;
    clearSelectedItem();
    SFX.nope();
    runSequence([{ who: activeId, text: `No veo cómo abrir ${name.toLowerCase()}.` }]);
    return;
  }

  // ===== VERBO: LLORAR =====
  if (v === "Llorar") {
    state.verbLocked = false;
    clearSelectedItem();
    performCry(id);
    return;
  }

  // ===== VERBO: PATEAR =====
  if (v === "Patear") {
    clearSelectedItem();
    if (id === "guardia_fregona") {
      state.verbLocked = false;
      SFX.nope();
      runSequence([{
        who: "female",
        text: state.guardMopping
          ? "Mejor lo dejo limpiando el charco tan concentrado, con esos bíceps no conviene provocarlo."
          : "Con esos músculos y esa fregona, ni loca le doy una patada a él... aunque igual a mi compañero sí."
      }]);
      return;
    }
    if (id === "pourata") {
      commandLeaderWalk(POURATA_NPC.walkTo.x, POURATA_NPC.walkTo.y, () => {
        state.verbLocked = false;
        getActiveChar().facing = -1;
        triggerFemaleKickAnimation("¡CLANG!", false);
        runSequence([
          { who: "female", text: "¡Oye! Ese garfio suyo impone demasiado para patearle de verdad." }
        ]);
      }, false, true);
      return;
    }
    if (id === "garrapata") {
      const ws = state.garrapataBribed ? GARRAPATA_NPC.idleWalkTo : GARRAPATA_NPC.scrubWalkTo;
      commandLeaderWalk(ws.x, ws.y, () => {
        state.verbLocked = false;
        getActiveChar().facing = -1;
        triggerFemaleKickAnimation("¡SPLASH!", false);
        runSequence([
          { who: "garrapata", text: "¡EH! ¡Que me tiras el cubo de agua y me pisas lo fregao!" }
        ]);
      }, false, true);
      return;
    }
    if (id === "radiocassette") {
      state.verbLocked = false;
      SFX.nope();
      runSequence([{ who: "female", text: "¡Ni hablar! Si lo rompo de una patada nos quedamos sin música en mitad del Caribe." }]);
      return;
    }
    if (id === "grumetillo_cerveza" || id === "grumetillo_lechuga") {
      state.verbLocked = false;
      SFX.nope();
      runSequence([{ who: "female", text: "Deja en paz a los grumetillos, bastante tienen con su cerveza y su lechuga." }]);
      return;
    }
    performKick(target);
    return;
  }

  // ===== VERBO: USAR =====
  if (v === "Usar") {
    const usedItem = state.selectedItem ? { ...state.selectedItem } : null;
    state.verbLocked = false;
    clearSelectedItem();
    highlightVerbButton("Moverse");

    if (usedItem) {
      if (usedItem.id === "llave_calavera" && id === "puerta_calavera") {
        tryInteractSkullDoor(true);
        return;
      }
      if (usedItem.id === "llave" && id === "puerta_calavera") {
        SFX.nope();
        runSequence([{ who: activeId, text: "Esta llave oxidada no encaja aquí. ¡Solo sirve la llave con forma de calavera de Paco!" }]);
        return;
      }
      if (usedItem.id === "vaso" && (id === "grifo_grog" || id === "barriles_grog" || id === "barriles_grog_d")) {
        useCupOnGrogTapSequence();
        return;
      }
      if (usedItem.id === "jarra_pony" && (id === "grifo_grog" || id === "barriles_grog" || id === "barriles_grog_d")) {
        commandLeaderWalk(target.walkTo.x, target.walkTo.y, () => {
          SFX.glassBreak();
          removeItem("jarra_pony");
          runSequence([{
            who: activeId,
            text: "Vaya, creo que solo algo de metal me servirá para almacenar este fuerte grog. Me pregunto si alguien de la tripulacion tendrá algo que me sirva",
            duration: 4600
          }]);
        });
        return;
      }
      if (usedItem.id === "garfio" && (id === "grifo_grog" || id === "barriles_grog" || id === "barriles_grog_d")) {
        fillHookWithGrogSequence();
        return;
      }
      if (usedItem.id === "garfio_grog" && id === "hamaca") {
        giveHookGrogToHammockSequence();
        return;
      }
      if (usedItem.id === "garfio_grog" && id === "espada_madera") {
        SFX.nope();
        runSequence([{
          who: activeId,
          text: state.espadaIceMelted
            ? "El hielo ya está derretido. ¡Ahora solo tengo que coger la espada de madera!"
            : "Eso derretiría la espada tambien. He de conseguir que se derrita solo el hielo",
          duration: 3800
        }]);
        return;
      }
      if (usedItem.id === "pluma" && id === "hamaca") {
        wakeHammockWithFeatherSequence();
        return;
      }
      if ((usedItem.id === "cinta_temazos" || usedItem.id === "radiocassete") && id === "hamaca") {
        state.selectedItem = usedItem;
        state.currentVerb = "Dar";
        interactWithTarget(target, wx, wy);
        return;
      }
      if (usedItem.id === "abrelatas_garfios" && id === "pourata") {
        state.selectedItem = usedItem;
        state.currentVerb = "Dar";
        interactWithTarget(target, wx, wy);
        return;
      }
      if (usedItem.id === "sazonador_lechugas" && id === "grumetillo_lechuga") {
        state.selectedItem = usedItem;
        state.currentVerb = "Dar";
        interactWithTarget(target, wx, wy);
        return;
      }
      if (usedItem.id === "birrete_estudiante" && id === "grumetillo_cerveza") {
        state.selectedItem = usedItem;
        state.currentVerb = "Dar";
        interactWithTarget(target, wx, wy);
        return;
      }
      if (usedItem.id === "botella_ron" && (id === "male" || id === "female" || id === "self")) {
        const targetCharId = id === "self" ? activeId : id;
        useRumOnCharacter(targetCharId);
        return;
      }
      if (usedItem.id === "botella_ron" && id === "espada_madera") {
        commandLeaderWalk(target.walkTo.x, target.walkTo.y, () => {
          getActiveChar().facing = 1;
          if (state.espadaIceMelted) {
            runSequence([{ who: activeId, text: "El hielo ya está derretido. ¡Ahora solo tengo que coger la espada de madera!" }]);
            return;
          }
          state.espadaIceMelted = true;
          SFX.treasureFanfare();
          spawnPickupSparkles(424, 246, false);
          spawnPickupSparkles(412, 272, false);
          showToast("🔥 ¡El Ron Almirante ha derretido el bloque de hielo!");
          runSequence([{
            who: activeId,
            text: "¡Chsssss! ¡Este Ron Almirante es peor que el anticongelante y ha derretido el bloque de hielo al instante! Ahora ya puedo coger la espada de madera.",
            duration: 4200
          }]);
        }, false, true);
        return;
      }
      if (usedItem.id === "llave" && id === "cofre") {
        openChestWithKeyAction();
        return;
      }
      if (usedItem.id === "radiocassete" && id === "radiocassette") {
        commandLeaderWalk(target.walkTo.x, target.walkTo.y, () => {
          getActiveChar().facing = 1;
          const firstUnlock = !state.gigatronTrackUnlocked;
          state.gigatronTrackUnlocked = true;
          selectMusicTrack("gigatron", { autoplay: true, restart: true });
          syncJukeboxUI();
          spawnPickupSparkles(1336, 294, false);
          showToast(firstUnlock
            ? "🤘 ¡Canción «Gigatron» desbloqueada! Ya puedes elegirla siempre en el radiocassette ♪"
            : "🤘 Banda sonora: «Gigatron» ♪"
          );
          runSequence([{
            who: activeId,
            text: "¡PLAY! 🤘 ¡A todo volumen suena «Gigatron» en el radiocassette! A partir de ahora podemos elegir esta canción cuando queramos.",
            duration: 3200
          }]);
        }, false, true);
        return;
      }
      if (usedItem.id === "radiocassete") {
        SFX.nope();
        runSequence([{ who: activeId, text: "Esta cinta de Gigatron seguro que suena brutal si la meto en el radiocassette antiguo que hay junto al timón." }]);
        return;
      }
      if (usedItem.id === "cinta_temazos" && id === "radiocassette") {
        commandLeaderWalk(target.walkTo.x, target.walkTo.y, () => {
          getActiveChar().facing = 1;
          state.temazosUnlocked = true;
          if (typeof syncJukeboxUI === "function") syncJukeboxUI();
          spawnPickupSparkles(1336, 294, false);
          SFX.pickup();
          showToast("♪ ¡Cinta «Temazos piratas» lista en el radiocassette! Elige canción o reproduce la playlist ♪");
          openRadioCassetteMenu("Usar");
        }, false, true);
        return;
      }
      if (usedItem.id === "cinta_temazos") {
        SFX.nope();
        runSequence([{ who: activeId, text: "Esta cinta de «Temazos piratas» va directa al radiocassette antiguo que hay junto al timón." }]);
        return;
      }
      if ((usedItem.id === "moneda" || usedItem.id === "boina") && id === "garrapata") {
        // Por comodidad, usar la moneda o la boina en Garrapata equivale a dárselas
        state.selectedItem = usedItem;
        state.currentVerb = "Dar";
        interactWithTarget(target, wx, wy);
        return;
      }
      if (id === "garrapata") {
        const ws = state.garrapataBribed ? GARRAPATA_NPC.idleWalkTo : GARRAPATA_NPC.scrubWalkTo;
        commandLeaderWalk(ws.x, ws.y, () => {
          getActiveChar().facing = -1;
          SFX.nope();
          runSequence([{ who: "garrapata", text: "No me interesa", duration: 1800 }]);
        }, false, true);
        return;
      }
      SFX.nope();
      runSequence([{ who: activeId, text: `No veo cómo usar ${usedItem.name.toLowerCase()} con ${name.toLowerCase()}.` }]);
      return;
    }

    if (id === "espada_madera" && !state.taken.espada_madera) {
      if (!state.espadaIceMelted) {
        SFX.nope();
        runSequence([{ who: activeId, text: "¡Está clavada en un bloque de hielo macizo y no se puede sacar! Necesito algo muy fuerte para derretirlo..." }]);
      } else {
        runSequence([{ who: activeId, text: "El hielo ya se ha derretido. ¡Ahora solo tengo que coger la espada de madera!" }]);
      }
      return;
    }
    if (id === "puerta_bodega") {
      commandLeaderWalk(target.walkTo.x, target.walkTo.y, () => transitionToScene("calavera"), true, true);
      return;
    }
    if (id === "volver_bodega") {
      commandLeaderWalk(target.walkTo.x, target.walkTo.y, () => transitionToScene("bodega", "fromCalavera"), true, true);
      return;
    }
    if (id === "jarra_pony") {
      commandLeaderWalk(target.walkTo.x, target.walkTo.y, () => {
        if (state.taken && state.taken.jarra_pony) return;
        if (!state.taken) state.taken = {};
        state.taken.jarra_pony = true;
        addItem("jarra_pony", "Jarra «El Pony Pisador»", [585, 252]);
        runSequence([{ who: activeId, text: "Me guardo esta jarra vacía. ¡Parece de una taberna con mucha historia!" }]);
      });
      return;
    }
    if (id === "laud_pony") {
      commandLeaderWalk(target.walkTo.x, target.walkTo.y, () => {
        if (state.taken && state.taken.laud_pony) return;
        if (!state.taken) state.taken = {};
        state.taken.laud_pony = true;
        addItem("laud_pony", "Laúd «El Pony Pisador»", [642, 245]);
        runSequence([{ who: activeId, text: "¡Un laúd con el logo de la taberna El Pony Pisador! Me lo llevo." }]);
      });
      return;
    }
    if (id === "puerta_calavera") {
      tryInteractSkullDoor(false);
      return;
    }
    if (id === "puerta_batcueva") {
      commandLeaderWalk(target.walkTo.x, target.walkTo.y, () => {
        if (state.batcuevaUnlocked) {
          SFX.click();
          if (typeof openBatcuevaScene === "function") openBatcuevaScene();
          return;
        }
        SFX.click();
        runSequence([{ who: activeId, text: "Vaya, es un código numérico" }], () => {
          openBatcuevaKeypadModal(activeId);
        });
      }, false, true);
      return;
    }

    if (id === "ojo_buey") {
      lookThroughPortholeSequence();
      return;
    }
    if (id === "vela") {
      candleBurnSequence();
      return;
    }
    if (id === "grifo_grog") {
      openGrogTapAction();
      return;
    }
    if (id === "hamaca" && state.hammockAwake && hasItem("garfio_grog")) {
      giveHookGrogToHammockSequence();
      return;
    }
    if (id === "hamaca" && hasItem("pluma") && !state.hammockAwake) {
      wakeHammockWithFeatherSequence();
      return;
    }
    if (id === "escaleras") {
      tryEnterCabinStairs();
      return;
    }
    if (id === "mastil") {
      commandLeaderWalk(target.walkTo.x, target.walkTo.y, () => {
        if (typeof enterCofaMastil === "function") enterCofaMastil();
      }, true, true);
      return;
    }
    if (id === "escaleras_subir") {
      commandLeaderWalk(target.walkTo.x, target.walkTo.y, () => transitionToScene("deck"), true, true);
      return;
    }
    if (id === "ir_popa") {
      commandLeaderWalk(target.walkTo.x, target.walkTo.y, () => transitionToScene("popa"), true, true);
      return;
    }
    if (id === "volver_cubierta") {
      commandLeaderWalk(target.walkTo.x, target.walkTo.y, () => transitionToScene("deck", "fromPopa"), true, true);
      return;
    }
    if (id === "escaleras_bodega") {
      commandLeaderWalk(target.walkTo.x, target.walkTo.y, () => transitionToScene("bodega"), true, true);
      return;
    }
    if (id === "escaleras_popa") {
      commandLeaderWalk(target.walkTo.x, target.walkTo.y, () => transitionToScene("popa", "fromBodega"), true, true);
      return;
    }
    if (id === "cofre" && hasItem("llave") && !state.chestOpened) {
      openChestWithKeyAction();
      return;
    }
    if (id === "catalejo" && !state.taken.catalejo) {
      runSequence([{ who: activeId, text: "Primero tengo que coger el catalejo para poder usarlo." }]);
      return;
    }
    if (id === "radiocassette") {
      commandLeaderWalk(target.walkTo.x, target.walkTo.y, () => {
        getActiveChar().facing = 1;
        openRadioCassetteMenu("Usar");
      }, false, true);
      return;
    }
    if (id === "barril" && !state.barrelOpen) {
      openBarrelAction();
      return;
    }
    SFX.nope();
    runSequence([{ who: activeId, text: `No sé cómo usar ${name.toLowerCase()} así directamente.` }]);
    return;
  }

  // ===== VERBO: QUEJARSE (Pirata Garrapata) =====
  if (v === "Quejarse" && typeof isGarrapataActive === "function" && isGarrapataActive()) {
    performGarrapataComplain();
    return;
  }

  // ===== VERBOS: BAILAR / ASUSTARSE (Pirata Paco) =====
  if (v === "Bailar" && typeof isPacoActive === "function" && isPacoActive()) {
    performPacoDance();
    return;
  }
  if (v === "Asustarse" && typeof isPacoActive === "function" && isPacoActive()) {
    performPacoScare(target ? { name } : null);
    return;
  }

  // ===== VERBOS: PIRATEAR / FRIKEAR (Pourata) =====
  if (v === "Piratear" && typeof isPourataActive === "function" && isPourataActive()) {
    performPourataPirate();
    return;
  }
  if (v === "Frikear" && typeof isPourataActive === "function" && isPourataActive()) {
    performPourataGeek();
    return;
  }

  // ===== VERBOS: COMER / RECORDAR (PirArti) =====
  if (v === "Comer" && typeof isPirartiActive === "function" && isPirartiActive()) {
    performPirartiEat();
    return;
  }
  if (v === "Recordar" && typeof isPirartiActive === "function" && isPirartiActive()) {
    performPirartiRemember();
    return;
  }

  // ===== VERBOS: BEBER / DAR LA BRASA (Grumete Cesar) =====
  if (v === "Beber" && typeof isCesarActive === "function" && isCesarActive()) {
    performCesarDrink();
    return;
  }
  if (v === "Dar la brasa" && typeof isCesarActive === "function" && isCesarActive()) {
    performCesarGeopolitics();
    return;
  }

  // ===== VERBOS: JUEGOS DE MESA / VOLEY (Maestra de la Espada) =====
  if ((v === "Juegos de mesa" || v === "Jugar juegos de mesa") && typeof isSwordMasterActive === "function" && isSwordMasterActive()) {
    performSwordMasterBoardGame();
    return;
  }
  if ((v === "Duelo" || v === "Jugar a voley" || v === "Voley") && typeof isSwordMasterActive === "function" && isSwordMasterActive()) {
    performSwordMasterVolley();
    return;
  }

  // ===== VERBOS: HACER PESAS / FOTOGRAFIAR (PiraTux) =====
  if (v === "Hacer pesas" && typeof isPiratuxActive === "function" && isPiratuxActive()) {
    performPiratuxWeights();
    return;
  }
  if (v === "Fotografiar" && typeof isPiratuxActive === "function" && isPiratuxActive()) {
    performPiratuxPhoto();
    return;
  }

  // ===== VERBO: HABLAR / INSULTAR =====
  if (v === "Hablar" || v === "Insultar") {
    if (typeof isGarrapataActive === "function" && isGarrapataActive()) {
      state.verbLocked = false;
      clearSelectedItem();
      if (id === "female") {
        SFX.nope();
        runSequence([
          { who: "garrapata", text: "¡Ni loco me atrevo a insultar a la capitana pirata! ¡Con una patada me manda al fondo del mar!", duration: 3100 }
        ]);
      } else {
        SFX.speakGarrapata();
        runSequence([
          { who: "garrapata", text: `¡Eh, ${name}! ${nextGarrapataInsult()}`, duration: 3000 }
        ]);
      }
      return;
    }
    const isInsult = v === "Insultar" || activeId === "female";
    state.verbLocked = false;
    clearSelectedItem();
    if (id === "guardia_fregona") {
      SFX.click();
      const walkX = Math.max(210, Math.min(state.guardX - 96, GUARD_NPC.walkTo.x));
      commandLeaderWalk(walkX, GUARD_NPC.walkTo.y, () => {
        getActiveChar().facing = state.guardX >= getActiveChar().x ? 1 : -1;
        if (typeof startPiraTuxConversation === "function") {
          startPiraTuxConversation(isInsult ? nextFemaleInsult() + " " : "");
        }
      }, false, true);
      return;
    }
    if (id === "garrapata") {
      SFX.click();
      const active = getActiveChar();
      const gx = state.garrapataBribed ? GARRAPATA_NPC.idleX : GARRAPATA_NPC.scrubX;
      const gy = state.garrapataBribed ? GARRAPATA_NPC.idleY : GARRAPATA_NPC.scrubY;
      const walkSpot = state.garrapataBribed ? GARRAPATA_NPC.idleWalkTo : GARRAPATA_NPC.scrubWalkTo;
      if (Math.hypot(active.x - gx, active.y - gy) <= 155) {
        active.moving = false;
        active.speedCur = 0;
        active.facing = gx >= active.x ? 1 : -1;
        openWithOptionalInsult(() => openGarrapataDialogue());
      } else {
        commandLeaderWalk(walkSpot.x, walkSpot.y, () => {
          active.facing = gx >= active.x ? 1 : -1;
          openWithOptionalInsult(() => openGarrapataDialogue());
        }, false, true);
      }
      return;
    }
    if (id === "pourata") {
      SFX.click();
      // Si llevamos el garfio lleno de grog antes de dárselo a Paco, ni nos acercamos a hablarle
      if (hasItem("garfio_grog") && !state.hammockGivenGrog) {
        startPourataConversation();
        return;
      }
      const active = getActiveChar();
      if (Math.hypot(active.x - POURATA_NPC.x, active.y - POURATA_NPC.y) <= 130) {
        active.moving = false;
        active.speedCur = 0;
        active.facing = POURATA_NPC.x >= active.x ? 1 : -1;
        startPourataConversation();
      } else {
        commandLeaderWalk(POURATA_NPC.walkTo.x, POURATA_NPC.walkTo.y, () => {
          active.facing = POURATA_NPC.x >= active.x ? 1 : -1;
          startPourataConversation();
        }, false, true);
      }
      return;
    }
    if (id === "grumetillo_cerveza") {
      SFX.click();
      const active = getActiveChar();
      const npc = BODEGA_NPCS.cerveza;
      if (Math.hypot(active.x - (npc.x + npc.w * 0.5), active.y - (npc.y + npc.h)) <= 165) {
        active.moving = false;
        active.speedCur = 0;
        active.facing = npc.x + npc.w * 0.5 >= active.x ? 1 : -1;
        openWithOptionalInsult(() => openBodegaSailorDialogue("cerveza"));
      } else {
        commandLeaderWalk(npc.walkTo.x, npc.walkTo.y, () => {
          active.facing = npc.x + npc.w * 0.5 >= active.x ? 1 : -1;
          openWithOptionalInsult(() => openBodegaSailorDialogue("cerveza"));
        }, false, true);
      }
      return;
    }
    if (id === "grumetillo_lechuga") {
      SFX.click();
      const active = getActiveChar();
      const npc = BODEGA_NPCS.lechuga;
      if (Math.hypot(active.x - (npc.x + npc.w * 0.5), active.y - (npc.y + npc.h)) <= 165) {
        active.moving = false;
        active.speedCur = 0;
        active.facing = npc.x + npc.w * 0.5 >= active.x ? 1 : -1;
        openWithOptionalInsult(() => openBodegaSailorDialogue("lechuga"));
      } else {
        commandLeaderWalk(npc.walkTo.x, npc.walkTo.y, () => {
          active.facing = npc.x + npc.w * 0.5 >= active.x ? 1 : -1;
          openWithOptionalInsult(() => openBodegaSailorDialogue("lechuga"));
        }, false, true);
      }
      return;
    }
    if (id === "hamaca") {
      SFX.click();
      commandLeaderWalk(HAMMOCK_NPC.walkTo.x, HAMMOCK_NPC.walkTo.y, () => {
        getActiveChar().facing = -1;
        if (!state.hammockAwake) {
          const opener = isInsult ? nextFemaleInsult() + " " : "";
          setHammockExtraSwing(0.03);
          runSequence([
            { who: activeId, text: opener + "¡Eh! ¡Tú, el de la hamaca! ¡Despierta!" },
            { who: "hamaca", text: "Zzz... zzz...", duration: 1700 },
            { who: activeId, text: "No hace ni caso porque está profundamente dormido. Tal vez con una pluma podría hacerle cosquillas..." }
          ]);
        } else {
          setHammockExtraSwing(0.04);
          startPacoConversation();
        }
      }, false, true);
      return;
    }
    if (id === otherId) {
      SFX.click();
      walkToTalkToCompanion();
      return;
    }
    if (id === "loro") {
      commandLeaderWalk(target.walkTo.x, target.walkTo.y, () => {
        if (activeId === "male") {
          runSequence([
            { who: "male", text: "Hola, lorito..." },
            { who: "loro", text: "¿Qué?", duration: 1650 },
            {
              who: "male",
              text: "Me recuerda a alguien",
              duration: 2600,
              onStart: () => {
                const m = state.chars.male;
                m.facing = 1;
                m.hearBounce = 0.28;
                selectRings.push({ x: m.x, y: m.y, life: 26, maxLife: 26 });
              }
            }
          ]);
        } else {
          runSequence([
            { who: "female", text: `${nextFemaleInsult()} ¡Pajarraco verde!` },
            { who: "loro", text: "¡RRRK! ¡Como metas la mano te dejo igual que a Pourata! ¡RRRK!" }
          ]);
        }
      }, false, true);
      return;
    }
    if (id === "pollo") {
      SFX.chicken();
      runSequence([
        { who: activeId, text: isInsult ? `${nextFemaleInsult()} ¡Pollo de goma inútil!` : "Dime, pollo de goma... ¿dónde escondieron el tesoro?" },
        { who: activeId, text: "*...silencio de goma.*" }
      ]);
      return;
    }
    if (id === "escaleras") {
      commandLeaderWalk(target.walkTo.x, target.walkTo.y, () => {
        runSequence([{ who: activeId, text: (isInsult ? nextFemaleInsult() + " " : "") + "¡¿Hay alguien abajo en el camarote?! ...Solo se oye un loro verde graznando." }]);
      }, false);
      return;
    }
    if (id === "radiocassette") {
      runSequence([{
        who: activeId,
        text: isInsult
          ? `${nextFemaleInsult()} ¡Pon un buen temazo pirata! (Mejor lo miro o lo uso para cambiar la cinta.)`
          : "No responde por voz, pero si lo miro o lo uso puedo cambiar la cinta de música."
      }]);
      return;
    }
    if (id === "timon") {
      commandLeaderWalk(target.walkTo.x, target.walkTo.y, () => {
        runSequence([
          { who: activeId, text: isInsult ? `${nextFemaleInsult()} ¡Gira bien, timón de madera!` : "Hola, timón. ¿Ponemos rumbo a Isla Mêlée?" },
          { who: otherId, text: otherId === "female" ? "¿Qué?" : "¡Rumbo firme, capitana!" }
        ]);
      }, false);
      return;
    }
    if (id === "self") {
      runSequence([
        { who: activeId, text: activeId === "male" ? "¡Qué elegancia la mía paseando por el barco!" : "Soy la pirata más temible y malhablada de este barco." },
        { who: otherId, text: otherId === "female" ? "¿Qué?" : "¡Totalmente de acuerdo!" }
      ]);
      return;
    }
    runSequence([{
      who: activeId,
      text: isInsult
        ? `${nextFemaleInsult()} ...Aunque insultar a ${name.toLowerCase()} no sirve de mucho.`
        : `No creo que ${name.toLowerCase()} me vaya a responder.`
    }]);
    return;
  }

  // ===== VERBO: COGER =====
  if (v === "Coger") {
    state.verbLocked = false;
    clearSelectedItem();
    if (id === "jarra_pony") {
      commandLeaderWalk(target.walkTo.x, target.walkTo.y, () => {
        if (state.taken && state.taken.jarra_pony) return;
        if (!state.taken) state.taken = {};
        state.taken.jarra_pony = true;
        addItem("jarra_pony", "Jarra «El Pony Pisador»", [585, 252]);
        runSequence([{ who: activeId, text: "Me guardo esta jarra vacía. ¡Parece de una taberna con mucha historia!" }]);
      });
      return;
    }
    if (id === "laud_pony") {
      commandLeaderWalk(target.walkTo.x, target.walkTo.y, () => {
        if (state.taken && state.taken.laud_pony) return;
        if (!state.taken) state.taken = {};
        state.taken.laud_pony = true;
        addItem("laud_pony", "Laúd «El Pony Pisador»", [642, 245]);
        runSequence([{ who: activeId, text: "¡Un laúd con el logo de la taberna El Pony Pisador! Me lo llevo." }]);
      });
      return;
    }
    if (id === "espada_madera") {
      commandLeaderWalk(target.walkTo.x, target.walkTo.y, () => {
        if (state.taken.espada_madera) return;
        if (!state.espadaIceMelted) {
          getActiveChar().facing = 1;
          SFX.nope();
          runSequence([{
            who: activeId,
            text: "¡Buf! ¡Por más que tiro no hay forma de sacarla! Está clavada en un bloque de hielo macizo. Necesitaría algo muy fuerte para derretirlo...",
            duration: 3800
          }]);
          return;
        }
        state.taken.espada_madera = true;
        getActiveChar().facing = 1;
        addItem("espada_madera", "Espada de madera", [424, 246]);
        playCinematicVideo(SWORD_VIDEO_SRC, () => {
          runSequence([
            { who: activeId, text: "¡Ya tengo mi espada de madera! Que tiemblen todos los espadachines del Caribe." }
          ]);
        });
      }, false, true);
      return;
    }
    if (id === "radiocassette") {
      SFX.nope();
      runSequence([{ who: activeId, text: "Pesa como un ancla y lleva ocho pilas tamaño cañón. Mejor lo dejo junto al timón y lo uso desde aquí." }]);
      return;
    }
    if (id === "vela") {
      candleBurnSequence();
      return;
    }
    if (id === "marioneta_chico") {
      commandLeaderWalk(target.walkTo.x, target.walkTo.y, () => {
        if (state.taken.marioneta_chico) return;
        if (activeId === "male") {
          state.taken.marioneta_chico = true;
          getActiveChar().facing = 1;
          addItem("marioneta_chico", "Marioneta de bardo", [1258, 316]);
          runSequence([{ who: "male", text: "¡Qué marioneta de bardo tan maja! Con su boina verde y su laúd... Me la guardo en el inventario." }]);
        } else {
          const f = state.chars.female;
          f.facing = 1;
          f.hearBounce = 0.28;
          selectRings.push({ x: f.x, y: f.y, life: 26, maxLife: 26 });
          SFX.nope();
          runSequence([{
            who: "female",
            text: "No quiero esa marioneta. Me recuerda a alguien. Me da mal rollo",
            duration: 3400
          }]);
        }
      }, false, true);
      return;
    }
    if (id === "marioneta_chica") {
      commandLeaderWalk(target.walkTo.x, target.walkTo.y, () => {
        if (state.taken.marioneta_chica) return;
        if (activeId === "female") {
          state.taken.marioneta_chica = true;
          getActiveChar().facing = 1;
          addItem("marioneta_chica", "Marioneta de tavernera", [1180, 324]);
          runSequence([{ who: "female", text: "¡Esta marioneta de tavernera sí que mola! Con su vestido verde y su jarra de cerveza... ¡pa' la saca!" }]);
        } else {
          const m = state.chars.male;
          m.facing = 1;
          m.hearBounce = 0.28;
          selectRings.push({ x: m.x, y: m.y, life: 26, maxLife: 26 });
          SFX.nope();
          runSequence([{
            who: "male",
            text: "No quiero esa marioneta. Me recuerda a alguien. Me da mal rollo",
            duration: 3400
          }]);
        }
      }, false, true);
      return;
    }
    if (id === "cama_capitan") {
      SFX.nope();
      runSequence([{ who: activeId, text: "La cama del capitán no me cabe en el bolsillo... ¡y los peluches están muy a gusto!" }]);
      return;
    }
    if (id === "vaso_gracia") {
      commandLeaderWalk(target.walkTo.x, target.walkTo.y, () => {
        if (!state.taken.vaso) {
          state.taken.vaso = true;
          getActiveChar().facing = 1;
          addItem("vaso", "Vaso Fiestas Gràcia", [768, 250]);
          runSequence([{ who: activeId, text: "¡Un vaso de plástico reutilizable de las Fiestas de Gràcia! Ideal para llevarse un trago." }]);
        }
      }, false, true);
      return;
    }
    if (id === "loro") {
      commandLeaderWalk(target.walkTo.x, target.walkTo.y, () => {
        SFX.parrotSquawk();
        runSequence([
          { who: activeId, text: "No quiero acabar como Pourata", duration: 2400 }
        ]);
      }, false, true);
      return;
    }
    if (id === "pluma") {
      commandLeaderWalk(target.walkTo.x, target.walkTo.y, () => {
        if (!state.taken.pluma) {
          state.taken.pluma = true;
          getActiveChar().facing = 1;
          addItem("pluma", "Pluma", [842, 238]);
          runSequence([{ who: activeId, text: "¡Pluma al bolsillo! Suave y perfecta para escribir... o hacer cosquillas." }]);
        }
      }, false, true);
      return;
    }
    if (id === "tintero") {
      commandLeaderWalk(target.walkTo.x, target.walkTo.y, () => {
        if (!state.taken.tintero) {
          state.taken.tintero = true;
          getActiveChar().facing = 1;
          addItem("tintero", "Tintero", [885, 260]);
          runSequence([{ who: activeId, text: "Me llevo el tintero del capitán. ¡Con cuidado de no mancharme!" }]);
        }
      }, false, true);
      return;
    }
    if (id === "estanteria") {
      commandLeaderWalk(target.walkTo.x, target.walkTo.y, () => {
        if (!state.taken.libro) {
          state.taken.libro = true;
          addItem("libro", "Batmal y Bobin", [315, 165]);
          runSequence([
            { who: activeId, text: "He cogido el libro que sobresalía... Pone: «Las aventuras de Batmal y Bobin».", duration: 3000 }
          ]);
        } else {
          runSequence([{ who: activeId, text: "Ya me llevé el único libro interesante: «Las aventuras de Batmal y Bobin»." }]);
        }
      }, false, true);
      return;
    }
    if (id === "tablon") {
      inspectLoosePlankAction();
      return;
    }
    if (id === "guardia_fregona") {
      SFX.nope();
      runSequence([{ who: activeId, text: "Con esos músculos y esa fregona, como para intentar guardármelo en el bolsillo." }]);
      return;
    }
    if (id === "garrapata") {
      SFX.nope();
      runSequence([{ who: activeId, text: "Ni loco me guardo al Pirata Garrapata con su cubo jabonoso." }]);
      return;
    }
    if (id === "pourata") {
      SFX.nope();
      runSequence([{ who: activeId, text: "No creo que Pourata quiera meterse en mi bolsillo... y ese garfio pincha." }]);
      return;
    }
    if (id === "hamaca") {
      SFX.nope();
      runSequence([{ who: activeId, text: "Pesa demasiado con la hamaca y todo, mejor lo dejo ahí." }]);
      return;
    }
    if (id === "grumetillo_cerveza") {
      SFX.nope();
      runSequence([{ who: activeId, text: "No suelta la jarra de cerveza ni a tiros, como para meterlo en el bolsillo." }]);
      return;
    }
    if (id === "grumetillo_lechuga") {
      SFX.nope();
      runSequence([{ who: activeId, text: "No me cabe el grumetillo con su plato de lechuga en el inventario." }]);
      return;
    }
    if (id === "grifo_grog") {
      SFX.nope();
      runSequence([{ who: activeId, text: "El barril pesa media tonelada, pero puedo abrir el grifo o usar un recipiente para llenarlo de grog." }]);
      return;
    }
    if (id === "barriles_grog" || id === "barriles_grog_d") {
      SFX.nope();
      runSequence([{ who: activeId, text: "Cada barril de grog pesa media tonelada y me quemaría el bolsillo." }]);
      return;
    }
    if (id === "catalejo") {
      commandLeaderWalk(target.walkTo.x, target.walkTo.y, () => {
        if (!state.taken.catalejo) {
          state.taken.catalejo = true;
          getActiveChar().facing = 1;
          addItem("catalejo", "Catalejo", [1456, 426]);
          runSequence([
            { who: activeId, text: activeId === "male" ? "¡Genial! Un catalejo de latón. ¡Ya puedo usarlo desde el inventario!" : "Me llevo el catalejo. ¡Ahora puedo usarlo desde el inventario!" },
            { who: otherId, text: otherId === "female" ? "¿Qué? ¿Has cogido algo?" : "¡Buen ojo, capitana!" }
          ]);
        }
      }, false);
      return;
    }
    if (id === "cuerda") {
      commandLeaderWalk(target.walkTo.x, target.walkTo.y, () => {
        if (!state.taken.cuerda) {
          state.taken.cuerda = true;
          getActiveChar().facing = -1;
          addItem("cuerda", "Cuerda", [650, 400]);
          runSequence([{ who: activeId, text: "Una cuerda resistente. Todo buen aventurero pirata necesita una." }]);
        }
      }, false);
      return;
    }
    if (id === "barril") {
      if (!state.barrelOpen) {
        openBarrelAction();
      } else {
        SFX.nope();
        runSequence([{ who: activeId, text: "El barril pesa demasiado, pero ya me llevé el tesoro de dentro." }]);
      }
      return;
    }
    if (id === otherId) {
      SFX.nope();
      runSequence([
        { who: activeId, text: activeId === "male" ? "No creo que quepa en el inventario... ¡y ya me sigue a todas partes!" : "No voy a cargar con él y su pollo de goma encima." },
        { who: otherId, text: otherId === "female" ? "¿Qué?" : "¡Oye, que no peso tanto!" }
      ]);
      return;
    }
    if (id === "pollo") {
      SFX.chicken();
      runSequence([{ who: activeId, text: "¡Ya lo llevo agarrado! Nunca suelto mi pollo de goma." }]);
      return;
    }
    if (id === "cofre") {
      if (!state.chestOpened && hasItem("llave")) {
        openChestWithKeyAction();
      } else {
        commandLeaderWalk(target.walkTo.x, target.walkTo.y, () => {
          SFX.nope();
          runSequence([{
            who: activeId,
            text: state.chestOpened
              ? "El cofre ya está vacío y pesa una tonelada."
              : "Está clavado a la cubierta y cerrado con candado. Necesito una llave."
          }]);
        }, false);
      }
      return;
    }
    SFX.nope();
    runSequence([{ who: activeId, text: `No puedo meter ${name.toLowerCase()} en el bolsillo.` }]);
  }
}

/* =========================================================
   16. INTERACCIONES CON EL INVENTARIO
   ========================================================= */
function useRumOnCharacter(targetCharId) {
  if (targetCharId === "female") {
    SFX.nope();
    if (typeof lechuckRoomOpen !== "undefined" && lechuckRoomOpen) {
      showLechuckRoomSpeech("No me bebo eso ni de coña", 2600);
    } else {
      runSequence([{ who: "female", text: "No me bebo eso ni de coña", duration: 2400 }]);
    }
    return;
  }
  const m = state.chars.male;
  if (m.fallenTimer > 0 || m.rumDrinkTimer > 0) return;
  m.moving = false;
  m.speedCur = 0;
  m.onArrive = null;
  m.rumDrinkTimer = 2.1;
  SFX.pickup();
  if (typeof lechuckRoomOpen !== "undefined" && lechuckRoomOpen) {
    showLechuckRoomSpeech("Glug, glug, glug... ¡Uf, esto sabe a anticongelante puro!", 2400);
    setTimeout(() => {
      m.rumDrinkTimer = 0;
      m.rumFaintActive = true;
      m.fallenTimer = 4.0;
      SFX.nope();
      showLechuckRoomSpeech("¡Ugh...! *Hic* ... ¡Me mareo...!", 3200);
    }, 2150);
  } else {
    runSequence([
      { who: "male", text: "Glug, glug, glug... ¡Uf, esto sabe a anticongelante puro!", duration: 2100 },
      {
        who: "male",
        text: "¡Ugh...! *Hic* ... ¡Todo me da vueltas...!",
        duration: 3200,
        onStart: () => {
          m.rumDrinkTimer = 0;
          m.rumFaintActive = true;
          m.fallenTimer = 4.0;
          SFX.nope();
        }
      }
    ]);
  }
}

function handleInventoryClick(item) {
  if (spyglassActive || pourataTalking) {
    advanceOverlayStepNow();
    return;
  }
  if (state.isBusy) {
    advanceSpeechNow();
    return;
  }
  const v = state.currentVerb;
  const who = state.activeId;

  // 1. VERBO "DAR" -> selecciona el objeto para darlo a alguien (o clicar moneda / garfio con grog en modo inteligente)
  if (v === "Dar" || (!state.verbLocked && (item.id === "moneda" || item.id === "garfio_grog"))) {
    SFX.click();
    state.verbLocked = true;
    highlightVerbButton("Dar");
    state.selectedItem = { id: item.id, name: item.name };
    renderInventory();
    updateStatus("");
    return;
  }

  // 2. USAR CATALEJO (en la cofa del mástil lanza la cinemática del Easter egg; fuera, la vista animada normal)
  if (item.id === "catalejo" && (v === "Usar" || !state.verbLocked)) {
    state.verbLocked = false;
    clearSelectedItem();
    if (typeof cofaMastilOpen !== "undefined" && cofaMastilOpen) {
      if (typeof playCinematicVideo === "function" && typeof COFA_CATALEJO_VIDEO_SRC === "string") {
        playCinematicVideo(COFA_CATALEJO_VIDEO_SRC, () => {
          if (typeof openCofaCatalejoMenu === "function") openCofaCatalejoMenu();
        });
      } else if (typeof openCofaCatalejoMenu === "function") {
        openCofaCatalejoMenu();
      }
      return;
    }
    useSpyglassSequence();
    return;
  }

  // 3. USAR LLAVE, LLAVE CALAVERA, PLUMA, VASO, GARFIO, GARFIO CON GROG, CASSETTE GIGATRON, CINTA TEMAZOS, RON ALMIRANTE O JARRA PONY (seleccionar para combinar con la escena)
  if (
    (item.id === "llave" || item.id === "llave_calavera" || item.id === "pluma" || item.id === "vaso" || item.id === "garfio" || item.id === "garfio_grog" || item.id === "radiocassete" || item.id === "cinta_temazos" || item.id === "botella_ron" || item.id === "jarra_pony") &&
    v === "Usar"
  ) {
    SFX.click();
    state.verbLocked = true;
    highlightVerbButton("Usar");
    state.selectedItem = { id: item.id, name: item.name };
    renderInventory();
    updateStatus("");
    return;
  }

  if (
    (item.id === "llave" || item.id === "llave_calavera" || item.id === "pluma" || item.id === "vaso" || item.id === "garfio" || item.id === "garfio_grog" || item.id === "radiocassete" || item.id === "cinta_temazos" || item.id === "botella_ron") &&
    !state.verbLocked
  ) {
    SFX.click();
    state.verbLocked = true;
    highlightVerbButton("Usar");
    state.selectedItem = { id: item.id, name: item.name };
    renderInventory();
    updateStatus("");
    return;
  }

  // 4. MIRAR / USAR EL LIBRO -> "Las aventuras de Batmal y Bobin" + enlace YouTube
  if (item.id === "libro" && (v === "Mirar" || v === "Usar" || v === "Abrir" || !state.verbLocked)) {
    SFX.click();
    state.verbLocked = false;
    clearSelectedItem();
    openBatmalBookMenu();
    return;
  }

  // 4b. MIRAR CUALQUIERA DE LAS DOS MARIONETAS -> "Hay un enlace, ¿quieres acceder?"
  if (
    (item.id === "marioneta_chico" || item.id === "marioneta_chica") &&
    (v === "Mirar" || v === "Usar" || v === "Abrir" || !state.verbLocked)
  ) {
    SFX.click();
    state.verbLocked = false;
    clearSelectedItem();
    openMarionetaLinkMenu(item);
    return;
  }

  // 4b-bis. MIRAR / OBSERVAR PELOTA DE FÚTBOL -> Easter egg con enlace a YouTube
  if (
    item.id === "pelota_futbol" &&
    (v === "Mirar" || v === "Usar" || !state.verbLocked)
  ) {
    SFX.click();
    state.verbLocked = false;
    clearSelectedItem();
    if (typeof openPelotaFutbolMenu === "function") openPelotaFutbolMenu();
    return;
  }

  // 4b-ter. MIRAR JARRA «EL PONY PISADOR» -> Easter egg con contador y enlace a YouTube
  if (item.id === "jarra_pony" && (v === "Mirar" || !state.verbLocked)) {
    SFX.click();
    state.verbLocked = false;
    clearSelectedItem();
    runSequence([{ who, text: "Una jarra de la mítica taberna El Pony Pisador" }], () => {
      if (typeof openJarraPonyMenu === "function") openJarraPonyMenu("jarra");
    });
    return;
  }

  // 4b-quater. MIRAR / USAR LAÚD «EL PONY PISADOR»
  if (item.id === "laud_pony" && v === "Mirar") {
    SFX.click();
    state.verbLocked = false;
    clearSelectedItem();
    runSequence([{ who, text: "Oh, un laud con el logo de la taverna El Pony Pisador" }], () => {
      if (typeof openJarraPonyMenu === "function") openJarraPonyMenu("laud");
    });
    return;
  }
  if (item.id === "laud_pony" && (v === "Usar" || !state.verbLocked)) {
    state.verbLocked = false;
    clearSelectedItem();
    SFX.luteChords();
    runSequence([{
      who,
      text: "No debí haberme pasado las clases de música chateando con el móvil",
      duration: 3800
    }]);
    return;
  }

  if (v === "Usar") {
    state.verbLocked = false;
    clearSelectedItem();
    if (item.id === "pollo") {
      SFX.chicken();
      runSequence([{ who, text: "¡PÍO! Todavía no he encontrado ninguna tirolina para usar el pollo de goma." }]);
    } else if (item.id === "espada_madera") {
      SFX.click();
      runSequence([{ who, text: "¡En guardia! ¡Luchas como un granjero! ...Aún necesito un rival digno para estrenar mi espada de madera." }]);
    } else if (item.id === "llave_calavera") {
      runSequence([{ who, text: "Esta llave con forma de calavera tiene pinta de abrir algo muy importante en nuestra aventura..." }]);
    } else if (item.id === "atleti") {
      runSequence([{ who, text: "Me lo pongo en el pecho con orgullo. ¡Oh, esto sí que es un tesoro!" }]);
    } else if (item.id === "mapa") {
      runSequence([{ who, text: "Según el mapa, la X está... debajo de una mancha sospechosa de grog." }]);
    } else if (item.id === "tintero") {
      runSequence([{ who, text: "Con pluma y tintero ya podría escribir mis propias aventuras piratas." }]);
    } else if (item.id === "camara_fotos") {
      SFX.pickup();
      const flash = document.createElement("div");
      flash.style.cssText = "position:fixed;inset:0;background:#fff;opacity:0.92;pointer-events:none;z-index:9999;transition:opacity 0.24s ease-out;";
      document.body.appendChild(flash);
      requestAnimationFrame(() => { flash.style.opacity = "0"; });
      setTimeout(() => { if (flash.parentNode) flash.parentNode.removeChild(flash); }, 280);
      runSequence([{ who, text: "*¡CLICK!* ¡Foto para el álbum pirata! ¡Qué bien hemos salido!" }]);
    } else {
      runSequence([{ who, text: `Ahora mismo no sé dónde usar ${item.name.toLowerCase()}.` }]);
    }
    return;
  }

  if (item.id === "atleti") {
    if (v === "Patear") {
      SFX.nope();
      runSequence([{ who: "female", text: "¡Ni hablar! ¡El escudo del Atleti se respeta, jamás se patea!" }]);
    } else if (v === "Llorar") {
      runSequence([
        { who: "male", text: "*Sniff...* Lloro de pura emoción rojiblanca. ¡Aúpa Atleti!", onStart: () => spawnCryBurst(16) }
      ], checkWetHandkerchiefUnlock);
    } else {
      runSequence([{ who, text: "El escudo del Atlético de Madrid... ¡Oh, esto sí que es un tesoro!" }]);
    }
    return;
  }

  if (v === "Moverse") {
    runSequence([{ who, text: `No puedo caminar sobre ${item.name.toLowerCase()}.` }]);
    return;
  }
  if (v === "Llorar") {
    if (item.id === "pollo") performCry("pollo");
    else {
      runSequence([
        { who: "male", text: `*Sniff...* Llorar sobre mi ${item.name.toLowerCase()} no resuelve nada.`, onStart: () => spawnCryBurst(14) }
      ], checkWetHandkerchiefUnlock);
    }
    return;
  }
  if (v === "Patear") {
    triggerFemaleKickAnimation("¡ZAS!", false);
    if (item.id === "pollo") {
      SFX.chicken();
      runSequence([
        { who: "female", text: "¡Al menos así deja de mirarme con esa cara!" },
        { who: "male", text: "¡EH! ¡Con mi pollo de goma no te metas!" }
      ]);
    } else {
      runSequence([{ who: "female", text: `Mejor no pateo ${item.name.toLowerCase()} o lo rompo.` }]);
    }
    return;
  }
  if (v === "Hablar" || v === "Insultar") {
    const isInsult = v === "Insultar" || who === "female";
    if (item.id === "pollo") {
      SFX.chicken();
      runSequence([{ who, text: isInsult ? `${nextFemaleInsult()} ¡Pollo de goma inútil! ...Solo hace ¡pío!` : "¡Habla, pollo de goma! ...Solo hace ¡pío!" }]);
    } else {
      runSequence([{ who, text: isInsult ? `${nextFemaleInsult()} ...${item.name} ni se inmuta.` : `${item.name} guarda un silencio muy profesional.` }]);
    }
    return;
  }
  if (v === "Abrir") {
    runSequence([{ who, text: `No hay nada que abrir en ${item.name.toLowerCase()}.` }]);
    return;
  }
  if (item.id === "radiocassete") {
    SFX.metalRiff();
  }
  const desc = {
    pollo: "Un auténtico pollo de goma amarillo de alta mar.",
    mapa: "Marca una X borrosa sobre una mancha de grog.",
    catalejo: "Catalejo de latón. Ideal para avistar barcos enemigos.",
    cuerda: "Una buena cuerda pirata, siempre útil.",
    llave: "Una llave oxidada encontrada bajo el tablón salido. Seguro que abre el cofre.",
    moneda: "Una brillante moneda de oro. Seguro que convence a cierto grumete que friega...",
    libro: "En la portada pone: «Las aventuras de Batmal y Bobin».",
    pluma: "Una pluma blanca muy suave de la mesa del capitán. Ideal para hacer cosquillas en la nariz...",
    tintero: "Un tintero lleno de tinta azul noche.",
    vaso: "Un vaso reutilizable de plástico de las Fiestas de Gràcia. A ver si aguanta el grog de la bodega...",
    garfio: "El reluciente garfio metálico que nos ha prestado Pourata. Seguro que resiste el grog corrosivo.",
    garfio_grog: state.hammockGivenGrog
      ? "El garfio de Pourata todavía con restos de grog apestoso. ¡Ya podemos devolvérselo hablando con Pourata!"
      : "¡El garfio de Pourata lleno hasta el borde de grog burbujeante! Perfecto para Pirata Paco.",
    radiocassete: "¡Un cassette retro de «Gigatron» con puro heavy metal pirata! 🤘 Regalo de Paco. Seguro que suena genial en el radiocassette antiguo junto al timón.",
    llave_calavera: "Una misteriosa llave con forma de calavera que nos ha dado Pirata Paco. ¡Qué pinta tan pirata!",
    marioneta_chico: "Marioneta de bardo barbudo con boina verde con pluma, capa roja y laúd. ¡Lleva un enlace pegado!",
    marioneta_chica: "Marioneta de tavernera pelirroja con vestido verde, delantal y jarra de cerveza. ¡Lleva un enlace pegado!",
    doblon: "Un flamante doblón oxidado. ¡Riqueza pura!",
    panuelo: "Pesa dos kilos de pura lágrima salada.",
    espada_madera: "Una auténtica espada de madera de entrenamiento pirata. ¡Ideal para duelos de insultos!",
    bandera_pollo: "Una bandera pirata con un glorioso pollo de goma amarillo. Tal vez se pueda cambiar por la bandera de la cofa...",
    boina: "Una elegante boina de paño negro. ¡Tiene pinta de quedarle de lujo a Pirata Garrapata!",
    cinta_temazos: "Una cinta de radiocassette con la etiqueta «Temazos piratas» escrita a rotulador. ¡Hora de subir el volumen!",
    abrelatas_garfios: "Un abrelatas especial diseñado para garfios oxidados. Muy útil para cualquier pirata manco.",
    sazonador_lechugas: "Un frasco de sazonador especial para lechugas. ¡Ideal para conquistar el estómago de PirArti!",
    birrete_estudiante: "Un birrete de estudiante con borla dorada. ¡Seguro que al Grumete Cesar le viene de perlas para sus charlas!",
    llave_armario: "La llave que me dio la Maestra de la Espada. ¡Abre el armario grande de la cámara de LeChuck!",
    botella_ron: "Ron almirante. Vaya, esto es peor que anticongelante",
    camara_fotos: "Una cámara de fotos de juguete de colores. ¡Saca flashes de mentira cuando aprietas el botón!",
    pelota_futbol: "Una pelota de fútbol clásica de cuero cosido a mano. ¡Parece esconder un enlace secreto!"
  };
  state.verbLocked = false;
  clearSelectedItem();
  runSequence([{ who, text: desc[item.id] || "Ya lo llevamos encima." }]);
}

// ===== BLOQUE 2: ABRIR EL ARMARIO DE LA CÁMARA DE LECHUCK =====
if (typeof handleLechuckRoomClick === "function") {
  const _origHandleLechuckRoomClick = handleLechuckRoomClick;
  handleLechuckRoomClick = function (hs) {
    if (hs && hs.isWardrobeItem) {
      return _origHandleLechuckRoomClick(hs);
    }
    if (hs && hs.id === "armario_lechuck") {
      const verb = state.verbLocked ? state.currentVerb : "Abrir";
      const remaining = (typeof LECHUCK_WARDROBE_ITEMS !== "undefined")
        ? LECHUCK_WARDROBE_ITEMS.filter((it) => !state.taken[it.id] && !hasItem(it.id))
        : [];
      if (verb === "Mirar") {
        showLechuckRoomSpeech(
          state.lechuckWardrobeOpen
            ? (remaining.length
              ? `El armario está abierto. Todavía quedan ${remaining.length} objetos dentro: ¡puedo cogerlos uno a uno!`
              : "El armario grande ya está abierto y vacío.")
            : "Un armario muy grande de madera maciza. Está cerrado con llave."
        );
        return;
      }
      if (state.lechuckWardrobeOpen) {
        SFX.click();
        if (remaining.length) {
          showLechuckRoomSpeech("El armario está abierto. Aún quedan objetos dentro para coger.", 3800);
        } else {
          showLechuckRoomSpeech("El armario ya está abierto y vacío.", 3400);
        }
        return;
      }
      if (!hasItem("llave_armario")) {
        SFX.nope();
        showLechuckRoomSpeech("El armario está cerrado con llave. Necesito conseguir la llave para abrirlo.", 4200);
        return;
      }
      removeItem("llave_armario");
      state.lechuckWardrobeOpen = true;
      SFX.unlockChest();
      showToast("★ ¡Has abierto el armario! Recoge los objetos que hay dentro ★");
      showLechuckRoomSpeech("¡Abierto con la llave! Dentro veo una boina, la cinta «Temazos piratas», una cámara de fotos de juguete, un abrelatas para garfios, un sazonador para lechugas y un birrete de estudiante. ¡A cogerlos!", 6000);
      return;
    }
    return _origHandleLechuckRoomClick(hs);
  };
}

function openBatcuevaKeypadModal(activeId) {
  const existing = document.getElementById("batcueva-keypad-overlay");
  if (existing) existing.remove();

  let code = "";
  const overlay = document.createElement("div");
  overlay.id = "batcueva-keypad-overlay";
  overlay.style.cssText = [
    "position:fixed",
    "inset:0",
    "background:rgba(4,8,16,0.82)",
    "display:flex",
    "align-items:center",
    "justify-content:center",
    "z-index:9999",
    "padding:20px",
    "backdrop-filter:blur(4px)"
  ].join(";");

  overlay.innerHTML = `
    <div id="batcueva-keypad-box" style="background:linear-gradient(180deg,#2d3138,#181b20);border:3px solid #b88c38;border-radius:14px;padding:22px 24px;width:min(330px,92vw);box-shadow:0 24px 64px rgba(0,0,0,0.85), inset 0 1px 0 rgba(255,230,150,0.25);text-align:center;font-family:Georgia,serif;">
      <div style="font-size:13px;color:#d6b05c;letter-spacing:1.2px;text-transform:uppercase;margin-bottom:4px;">Acceso secreto a la batcueva</div>
      <div style="font-size:16px;color:#f3e6c8;font-weight:bold;margin-bottom:14px;">Código numérico (año de 4 cifras)</div>
      <div id="batcueva-display" style="background:#0a121a;border:2px solid #596575;border-radius:8px;padding:12px 10px;font-family:monospace;font-size:30px;letter-spacing:12px;color:#ffe26a;text-shadow:0 0 8px rgba(255,215,80,0.45);margin-bottom:10px;min-height:56px;display:flex;align-items:center;justify-content:center;">_ _ _ _</div>
      <div id="batcueva-msg" style="min-height:20px;font-size:13px;color:#ff8080;margin-bottom:12px;"></div>
      <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-bottom:12px;">
        ${["1","2","3","4","5","6","7","8","9","⌫","0","OK"].map((k) => {
          const isOk = k === "OK";
          const isDel = k === "⌫";
          const bg = isOk
            ? "linear-gradient(180deg,#52c46c,#2c8c42)"
            : isDel
              ? "linear-gradient(180deg,#8a3d3d,#5c2222)"
              : "linear-gradient(180deg,#48505c,#2c323b)";
          const col = isOk ? "#fff" : "#f3e6c8";
          return `<button type="button" data-key="${k}" style="cursor:pointer;background:${bg};color:${col};border:1px solid #8a7342;border-radius:8px;padding:12px 0;font-size:20px;font-weight:bold;box-shadow:0 3px 0 rgba(0,0,0,0.45);">${k}</button>`;
        }).join("")}
      </div>
      <button type="button" id="batcueva-cancel" style="cursor:pointer;background:rgba(20,24,30,0.9);color:#c8bca6;border:1px solid #59606b;border-radius:7px;padding:8px 20px;font-size:14px;">Cancelar</button>
    </div>
  `;

  document.body.appendChild(overlay);
  const display = overlay.querySelector("#batcueva-display");
  const msg = overlay.querySelector("#batcueva-msg");
  const box = overlay.querySelector("#batcueva-keypad-box");

  function renderCode() {
    const padded = code.padEnd(4, "_").split("").join(" ");
    if (display) display.textContent = padded;
  }

  function closeModal() {
    document.removeEventListener("keydown", onKey);
    overlay.remove();
  }

  function submitCode() {
    if (code.length < 4) {
      if (msg) msg.textContent = "Introduce un año de 4 cifras.";
      SFX.nope();
      return;
    }
    if (code === "1981") {
      state.batcuevaUnlocked = true;
      SFX.treasureFanfare();
      if (msg) {
        msg.style.color = "#6dff96";
        msg.textContent = "¡Código correcto!";
      }
      setTimeout(() => {
        closeModal();
        showToast("★ ¡Acceso secreto a la batcueva desbloqueado! ★");
        runSequence([{ who: activeId, text: "¡1981! ¡Código correcto! ¡La puerta de hierro se ha abierto!" }]);
      }, 450);
    } else {
      SFX.nope();
      if (msg) {
        msg.style.color = "#ff8080";
        msg.textContent = "Código incorrecto. Prueba otro año...";
      }
      if (box) {
        box.style.borderColor = "#ff4d4d";
        setTimeout(() => { if (box) box.style.borderColor = "#b88c38"; }, 360);
      }
      code = "";
      renderCode();
    }
  }

  function pressKey(k) {
    if (k === "⌫") {
      code = code.slice(0, -1);
      if (msg) msg.textContent = "";
      SFX.click();
      renderCode();
    } else if (k === "OK") {
      submitCode();
    } else if (/^\d$/.test(k) && code.length < 4) {
      code += k;
      if (msg) msg.textContent = "";
      SFX.click();
      renderCode();
      if (code.length === 4) {
        setTimeout(() => { if (code.length === 4 && overlay.parentNode) submitCode(); }, 180);
      }
    }
  }

  function onKey(e) {
    if (!overlay.parentNode) return;
    if (e.key === "Escape") { e.preventDefault(); closeModal(); }
    else if (e.key === "Backspace") { e.preventDefault(); pressKey("⌫"); }
    else if (e.key === "Enter") { e.preventDefault(); submitCode(); }
    else if (/^\d$/.test(e.key)) { e.preventDefault(); pressKey(e.key); }
  }

  overlay.querySelectorAll("[data-key]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      pressKey(btn.dataset.key);
    });
  });
  const cancelBtn = overlay.querySelector("#batcueva-cancel");
  if (cancelBtn) cancelBtn.addEventListener("click", (e) => { e.stopPropagation(); SFX.click(); closeModal(); });
  overlay.addEventListener("click", (e) => { if (e.target === overlay) closeModal(); });
  document.addEventListener("keydown", onKey);
}

// =========================================================
// ESCENA INTERACTIVA: LA BATCUEVA SECRETA (CON PERCHERO DE TRAJES)
// =========================================================
let batcuevaOpen = false;
let batcuevaRafId = null;
let batcuevaActors = {
  male:   { id: "male",   x: 340, y: 454, tx: 340, ty: 454, facing: 1, moving: false, stride: 0 },
  female: { id: "female", x: 258, y: 460, tx: 258, ty: 460, facing: 1, moving: false, stride: 0 }
};
let batcuevaSparkles = [];
let batcuevaSpeech = { text: "", until: 0 };
let batcuevaPendingCb = null;
let batcuevaLastTs = 0;

const BATCUEVA_OBSTACLES = [
  // Perchero de trajes compacto (los personajes rodean la base sin pisarlo)
  { x: 526, y: 422, w: 184, h: 62 },
  // Consola / Batordenador a la izquierda
  { x: 164, y: 270, w: 256, h: 102 },
  // Estalagmitas del primer plano izquierdo
  { x: 0, y: 432, w: 120, h: 108 }
];

const BATCUEVA_HOTSPOTS = [
  { id: "perchero_trajes", name: "Perchero de trajes",       x: 522, y: 248, w: 188, h: 234, walkTo: { x: 478, y: 458 } },
  { id: "batordenador",    name: "Batordenador pirata",      x: 178, y: 184, w: 230, h: 156, walkTo: { x: 320, y: 410 } },
  { id: "salir_batcueva",  name: "Volver al camarote",       x: 742, y: 176, w: 148, h: 224, walkTo: { x: 794, y: 418 } }
];

function isBatcuevaBlocked(x, y) {
  if (x < 72 || x > 888 || y < 354 || y > 518) return true;
  for (const ob of BATCUEVA_OBSTACLES) {
    if (x >= ob.x && x <= ob.x + ob.w && y >= ob.y && y <= ob.y + ob.h) return true;
  }
  return false;
}

function clampBatcuevaTarget(x, y) {
  let tx = Math.max(76, Math.min(882, x));
  let ty = Math.max(358, Math.min(514, y));
  // Empujar suavemente fuera del perchero o consola si hicieron clic encima
  const rack = BATCUEVA_OBSTACLES[0];
  if (tx >= rack.x && tx <= rack.x + rack.w && ty >= rack.y && ty <= rack.y + rack.h) {
    const dl = Math.abs(tx - rack.x);
    const dr = Math.abs(rack.x + rack.w - tx);
    const db = Math.abs(rack.y + rack.h - ty);
    if (db <= dl && db <= dr) ty = Math.min(514, rack.y + rack.h + 10);
    else if (dl <= dr) tx = rack.x - 16;
    else tx = rack.x + rack.w + 16;
  }
  const desk = BATCUEVA_OBSTACLES[1];
  if (tx >= desk.x && tx <= desk.x + desk.w && ty >= desk.y && ty <= desk.y + desk.h) {
    ty = desk.y + desk.h + 12;
  }
  const rock = BATCUEVA_OBSTACLES[2];
  if (tx >= rock.x && tx <= rock.x + rock.w && ty >= rock.y && ty <= rock.y + rock.h) {
    tx = rock.x + rock.w + 14;
  }
  return { x: tx, y: ty };
}

function spawnBatcuevaSparkles() {
  const now = performance.now();
  const pts = [
    { x: batcuevaActors.male.x, y: batcuevaActors.male.y - 84 },
    { x: batcuevaActors.female.x, y: batcuevaActors.female.y - 80 }
  ];
  pts.forEach((pt) => {
    for (let i = 0; i < 18; i++) {
      const ang = (Math.PI * 2 * i) / 18 + Math.random() * 0.25;
      const spd = 48 + Math.random() * 90;
      batcuevaSparkles.push({
        x: pt.x,
        y: pt.y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 20,
        born: now,
        life: 650 + Math.random() * 350,
        r: 3 + Math.random() * 3.5,
        col: i % 3 === 0 ? "#ffe566" : (i % 3 === 1 ? "#6be2ff" : "#ffffff")
      });
    }
  });
}

function showBatcuevaSpeech(text, ms = 3000) {
  batcuevaSpeech = { text, until: performance.now() + ms };
}

function drawBatcuevaPirateSuitsOnRack(rctx, t) {
  // Limpiar suavemente los dos trajes de superhéroe dentro del perchero con el tono piedra oscuro de la cueva
  rctx.save();
  const backGrad = rctx.createLinearGradient(505, 210, 505, 456);
  backGrad.addColorStop(0, "#1d2633");
  backGrad.addColorStop(0.55, "#232e3c");
  backGrad.addColorStop(1, "#3b4754");
  rctx.fillStyle = backGrad;
  rctx.beginPath();
  rctx.roundRect(496, 208, 232, 260, 6);
  rctx.fill();

  // Suelo de piedra tras la base del perchero
  rctx.fillStyle = "rgba(74, 88, 102, 0.55)";
  rctx.fillRect(496, 404, 232, 64);

  // Barra cromada superior del perchero
  rctx.fillStyle = "#9aa8b8";
  rctx.fillRect(494, 198, 238, 7);
  rctx.fillStyle = "#d8e2ed";
  rctx.fillRect(494, 199, 238, 2);

  // 1. Traje de pirata de la capitana Cristina (izquierda: camisa blanca, chaleco rojo, pañuelo carmesí, pantalón oscuro)
  const fx = 556, fy = 204;
  // Percha de madera
  rctx.strokeStyle = "#8a5a2c";
  rctx.lineWidth = 4;
  rctx.beginPath();
  rctx.moveTo(fx - 26, fy + 16);
  rctx.lineTo(fx, fy + 2);
  rctx.lineTo(fx + 26, fy + 16);
  rctx.stroke();
  // Pañuelo carmesí colgado arriba
  rctx.fillStyle = "#c92a2a";
  rctx.strokeStyle = "#2b0d0d";
  rctx.lineWidth = 2;
  rctx.beginPath();
  rctx.moveTo(fx - 18, fy - 4);
  rctx.quadraticCurveTo(fx, fy - 24, fx + 18, fy - 4);
  rctx.lineTo(fx + 24, fy + 12);
  rctx.lineTo(fx + 10, fy + 4);
  rctx.closePath();
  rctx.fill();
  rctx.stroke();
  // Camisa blanca pirata y mangas
  rctx.fillStyle = "#f2ece1";
  rctx.strokeStyle = "#1d222b";
  rctx.beginPath();
  rctx.roundRect(fx - 34, fy + 18, 68, 76, 6);
  rctx.fill();
  rctx.stroke();
  // Chaleco / corpiño burdeos con cordones dorados
  rctx.fillStyle = "#9b1f2e";
  rctx.fillRect(fx - 20, fy + 22, 40, 72);
  rctx.strokeStyle = "#f2c85b";
  rctx.lineWidth = 2;
  rctx.beginPath();
  rctx.moveTo(fx - 6, fy + 32); rctx.lineTo(fx + 6, fy + 44);
  rctx.moveTo(fx + 6, fy + 32); rctx.lineTo(fx - 6, fy + 44);
  rctx.stroke();
  // Cinturón con hebilla de oro
  rctx.fillStyle = "#3d2616";
  rctx.fillRect(fx - 22, fy + 82, 44, 11);
  rctx.fillStyle = "#f5c84c";
  rctx.fillRect(fx - 6, fy + 82, 12, 11);
  // Pantalón pirata oscuro
  rctx.fillStyle = "#26303d";
  rctx.strokeStyle = "#11161d";
  rctx.lineWidth = 2;
  rctx.fillRect(fx - 22, fy + 94, 20, 78);
  rctx.strokeRect(fx - 22, fy + 94, 20, 78);
  rctx.fillRect(fx + 2, fy + 94, 20, 78);
  rctx.strokeRect(fx + 2, fy + 94, 20, 78);

  // 2. Traje de capitán pirata de Juancalimocho (derecha: casaca azul marina, galones dorados, fajín rojo, sombrero tricornio)
  const mx = 666, my = 204;
  // Percha de madera
  rctx.strokeStyle = "#8a5a2c";
  rctx.lineWidth = 4;
  rctx.beginPath();
  rctx.moveTo(mx - 30, my + 16);
  rctx.lineTo(mx, my + 2);
  rctx.lineTo(mx + 30, my + 16);
  rctx.stroke();
  // Tricornio pirata colgado
  rctx.fillStyle = "#1d222b";
  rctx.strokeStyle = "#0a0d12";
  rctx.lineWidth = 2;
  rctx.beginPath();
  rctx.moveTo(mx - 28, my + 6);
  rctx.quadraticCurveTo(mx, my - 26, mx + 28, my + 6);
  rctx.closePath();
  rctx.fill();
  rctx.stroke();
  rctx.fillStyle = "#f5c84c";
  rctx.fillRect(mx - 20, my + 1, 40, 3);
  // Casaca larga azul marino con faldones
  rctx.fillStyle = "#1f3c66";
  rctx.strokeStyle = "#0e1c33";
  rctx.lineWidth = 2;
  rctx.beginPath();
  rctx.moveTo(mx - 34, my + 20);
  rctx.lineTo(mx + 34, my + 20);
  rctx.lineTo(mx + 42, my + 148);
  rctx.lineTo(mx + 8, my + 148);
  rctx.lineTo(mx, my + 112);
  rctx.lineTo(mx - 8, my + 148);
  rctx.lineTo(mx - 42, my + 148);
  rctx.closePath();
  rctx.fill();
  rctx.stroke();
  // Camisa interior blanca y fajín rojo
  rctx.fillStyle = "#f2ece1";
  rctx.fillRect(mx - 10, my + 22, 20, 62);
  rctx.fillStyle = "#b8232d";
  rctx.fillRect(mx - 24, my + 78, 48, 13);
  // Galones y botones dorados
  rctx.fillStyle = "#f5c84c";
  for (let b = 0; b < 4; b++) {
    rctx.beginPath();
    rctx.arc(mx - 16, my + 34 + b * 14, 2.5, 0, Math.PI * 2);
    rctx.arc(mx + 16, my + 34 + b * 14, 2.5, 0, Math.PI * 2);
    rctx.fill();
  }
  // Etiqueta sutil luminosa
  rctx.font = "bold 12px Georgia, serif";
  rctx.textAlign = "center";
  rctx.fillStyle = `rgba(255, 226, 106, ${(0.78 + Math.sin(t * 4) * 0.16).toFixed(2)})`;
  rctx.fillText("Trajes de pirata", 611, 462);
  rctx.restore();
}

function drawBatcuevaFrame(now = performance.now()) {
  if (!batcuevaOpen) return;
  const overlay = document.getElementById("batcueva-overlay");
  if (!overlay) return;
  const canvas = overlay.querySelector("#batcueva-canvas");
  if (!canvas) return;
  const rctx = canvas.getContext("2d");
  const t = now * 0.001;

  // Actualizar movimiento ultra fluido con delta-time real y aceleración/desaceleración suave
  const dt = Math.min(0.05, Math.max(0.001, (now - (batcuevaLastTs || now)) * 0.001));
  batcuevaLastTs = now;
  const male = batcuevaActors.male;
  const female = batcuevaActors.female;

  function stepActor(a, maxSpeed) {
    const dx = a.tx - a.x;
    const dy = a.ty - a.y;
    const dist = Math.hypot(dx, dy);
    if (dist > 2.5) {
      // Frenado suave al llegar al destino (ease-out) y arranque progresivo
      const easeOut = dist < 34 ? Math.max(0.32, dist / 34) : 1;
      a.curSpeed = (a.curSpeed || 0) + (maxSpeed * easeOut - (a.curSpeed || 0)) * Math.min(1, dt * 14);
      const move = Math.min(dist, a.curSpeed * dt);
      const nx = a.x + (dx / dist) * move;
      const ny = a.y + (dy / dist) * move;
      if (!isBatcuevaBlocked(nx, ny)) {
        a.x = nx;
        a.y = ny;
      } else if (!isBatcuevaBlocked(nx, a.y)) {
        a.x = nx;
      } else if (!isBatcuevaBlocked(a.x, ny)) {
        a.y = ny;
      } else {
        a.tx = a.x;
        a.ty = a.y;
        a.curSpeed = 0;
      }
      if (Math.abs(dx) > 2.0) a.facing = dx >= 0 ? 1 : -1;
      a.moving = true;
      a.stride += move;
    } else {
      a.moving = false;
      a.curSpeed = 0;
      if (a.id === "male" && batcuevaPendingCb) {
        const cb = batcuevaPendingCb;
        batcuevaPendingCb = null;
        cb();
      }
    }
  }

  stepActor(male, 215);
  // Seguidora suave sin tirones: histéresis para evitar micro-arranques
  const wantFx = male.x - male.facing * 62;
  const wantFy = Math.min(510, Math.max(362, male.y + 8));
  const fDist = Math.hypot(wantFx - female.x, wantFy - female.y);
  if (fDist > (female.moving ? 12 : 28) && !isBatcuevaBlocked(wantFx, wantFy)) {
    female.tx = wantFx;
    female.ty = wantFy;
  }
  stepActor(female, 200);

  rctx.clearRect(0, 0, 960, 540);
  const usePirateRackBg = state.wearingBatSuits && images.batcuevaPiratasBg && images.batcuevaPiratasBg.complete && images.batcuevaPiratasBg.naturalWidth > 0;
  const bg = usePirateRackBg ? images.batcuevaPiratasBg : images.batcuevaBg;
  if (bg && bg.complete && bg.naturalWidth > 0) {
    rctx.drawImage(bg, 0, 0, 960, 540);
  } else {
    rctx.fillStyle = "#0e151f";
    rctx.fillRect(0, 0, 960, 540);
  }

  // Radar animado sutil en el Batordenador
  rctx.save();
  const rx = 278, ry = 224, rr = 22;
  rctx.strokeStyle = "rgba(95, 255, 190, 0.45)";
  rctx.lineWidth = 1.5;
  rctx.beginPath();
  rctx.arc(rx, ry, rr, 0, Math.PI * 2);
  rctx.stroke();
  const ra = (t * 2.2) % (Math.PI * 2);
  rctx.beginPath();
  rctx.moveTo(rx, ry);
  rctx.lineTo(rx + Math.cos(ra) * rr, ry + Math.sin(ra) * rr);
  rctx.stroke();
  rctx.restore();

  // Si ya llevan los trajes de superhéroe, mostrar etiqueta luminosa sobre el perchero HD (o fallback procedural si aún carga)
  if (state.wearingBatSuits) {
    if (usePirateRackBg) {
      rctx.save();
      rctx.font = "bold 12px Georgia, serif";
      rctx.textAlign = "center";
      rctx.shadowColor = "rgba(0, 0, 0, 0.85)";
      rctx.shadowBlur = 4;
      rctx.fillStyle = `rgba(255, 226, 106, ${(0.82 + Math.sin(t * 4) * 0.14).toFixed(2)})`;
      rctx.fillText("Trajes de pirata", 616, 494);
      rctx.restore();
    } else {
      drawBatcuevaPirateSuitsOnRack(rctx, t);
    }
  }

  // Ordenar personajes por Y para profundidad natural
  const list = [male, female].sort((a, b) => a.y - b.y);
  list.forEach((a) => {
    const sc = 0.72 + ((a.y - 350) / 170) * 0.22;
    let img = null;
    if (state.wearingBatSuits) {
      img = a.id === "male" ? images.maleBatman : images.femaleRobin;
    } else {
      img = a.id === "male" ? images.maleIdle : images.femaleIdle;
    }
    if (!img || !img.complete || img.naturalWidth === 0) return;
    const h = (a.id === "male" ? 202 : 188) * sc;
    const w = h * (img.naturalWidth / img.naturalHeight);
    const breath = Math.sin(t * 2.4 + (a.id === "female" ? 1.5 : 0)) * 0.008;

    rctx.save();
    // Sombra de contacto dinámica suave
    const stepShadow = a.moving ? (1 - Math.abs(Math.sin(a.stride * 0.14)) * 0.11) : 1;
    rctx.fillStyle = "rgba(6, 10, 18, 0.48)";
    rctx.beginPath();
    rctx.ellipse(a.x, a.y - 2, w * 0.30 * stepShadow, 8 * sc * stepShadow, 0, 0, Math.PI * 2);
    rctx.fill();

    if (state.wearingBatSuits && typeof drawHeroBatSuit === "function") {
      rctx.translate(a.x, a.y);
      rctx.scale(a.facing === -1 ? -1 : 1, 1);
      drawHeroBatSuit(rctx, a.id, img, h, a.moving, a.stride, t);
    } else {
      const walkSheet = a.id === "male" ? images.maleWalk : images.femaleWalk;
      if (a.moving && walkSheet && walkSheet.complete && walkSheet.naturalWidth > 0) {
        const fw = walkSheet.naturalWidth / 4;
        const fh = walkSheet.naturalHeight;
        const fIdx = Math.floor(a.stride * 0.072) % 4;
        const dw = h * (fw / fh);
        const bob = -Math.abs(Math.sin(a.stride * 0.14)) * 2.8 * sc;
        rctx.translate(a.x, a.y + bob);
        rctx.scale(a.facing === -1 ? -1 : 1, 1);
        rctx.imageSmoothingEnabled = true;
        rctx.imageSmoothingQuality = "high";
        rctx.drawImage(walkSheet, fIdx * fw, 0, fw, fh, -dw * 0.5, -h, dw, h);
      } else {
        rctx.translate(a.x, a.y);
        rctx.scale((a.facing === -1 ? -1 : 1) * (1 - breath * 0.3), 1 + breath);
        rctx.imageSmoothingEnabled = true;
        rctx.imageSmoothingQuality = "high";
        rctx.drawImage(img, -w * 0.5, -h, w, h);
      }
    }
    rctx.restore();
  });

  // Destellos mágicos al cambiarse de traje
  if (batcuevaSparkles.length > 0) {
    batcuevaSparkles = batcuevaSparkles.filter((sp) => now - sp.born < sp.life);
    batcuevaSparkles.forEach((sp) => {
      const p = (now - sp.born) / sp.life;
      const sx = sp.x + sp.vx * (now - sp.born) * 0.001;
      const sy = sp.y + sp.vy * (now - sp.born) * 0.001 + p * p * 36;
      rctx.save();
      rctx.globalAlpha = Math.max(0, 1 - p);
      rctx.fillStyle = sp.col;
      rctx.beginPath();
      rctx.arc(sx, sy, sp.r * (1 - p * 0.4), 0, Math.PI * 2);
      rctx.fill();
      rctx.restore();
    });
  }

  // Globo de texto dentro de la Batcueva
  if (batcuevaSpeech.text && now < batcuevaSpeech.until) {
    rctx.save();
    rctx.font = "bold 17px Georgia, serif";
    const metrics = rctx.measureText(batcuevaSpeech.text);
    const bw = Math.min(820, metrics.width + 36);
    const bx = (960 - bw) * 0.5;
    const by = 22;
    rctx.fillStyle = "rgba(8, 16, 28, 0.88)";
    rctx.strokeStyle = "#f2c85b";
    rctx.lineWidth = 2;
    rctx.beginPath();
    rctx.roundRect(bx, by, bw, 42, 10);
    rctx.fill();
    rctx.stroke();
    rctx.fillStyle = "#ffe57f";
    rctx.textAlign = "center";
    rctx.textBaseline = "middle";
    rctx.fillText(batcuevaSpeech.text, 480, by + 21);
    rctx.restore();
  }

  batcuevaRafId = requestAnimationFrame(drawBatcuevaFrame);
}

function openBatcuevaRackChoiceModal() {
  const existing = document.getElementById("batcueva-rack-choice");
  if (existing) existing.remove();

  const overlay = document.createElement("div");
  overlay.id = "batcueva-rack-choice";
  overlay.style.cssText = "position:fixed;inset:0;background:rgba(4,8,16,0.68);display:flex;align-items:center;justify-content:center;z-index:10002;padding:20px;backdrop-filter:blur(3px);";

  const isWearing = Boolean(state.wearingBatSuits);
  const title = isWearing
    ? "En el perchero están vuestros antiguos trajes de pirata"
    : "Bonitos trajes, ¿nos los ponemos?";
  const optYes = isWearing
    ? "1. Sí, volver a los trajes de pirata"
    : "1. ¡Sí, ponernos los trajes!";
  const optNo = isWearing
    ? "2. No, seguir con los trajes de superhéroes"
    : "2. No, mejor seguir de piratas";

  overlay.innerHTML = `
    <div style="background:linear-gradient(180deg,#1a2433,#0e1520);border:2px solid #f2c85b;border-radius:12px;padding:22px 26px;max-width:440px;width:100%;text-align:center;box-shadow:0 20px 56px rgba(0,0,0,0.85);font-family:Georgia,serif;">
      <div style="color:#ffe26a;font-size:19px;font-weight:bold;margin-bottom:18px;">${title}</div>
      <div style="display:flex;flex-direction:column;gap:10px;">
        <button id="btn-bat-suit-yes" type="button" style="cursor:pointer;background:linear-gradient(180deg,#f2c85b,#c99024);color:#1d1106;border:2px solid #fff0b0;border-radius:8px;padding:11px 16px;font-size:15px;font-weight:bold;">${optYes}</button>
        <button id="btn-bat-suit-no" type="button" style="cursor:pointer;background:rgba(36,46,62,0.92);color:#e6dcc8;border:1px solid #6c7c94;border-radius:8px;padding:10px 16px;font-size:14px;">${optNo}</button>
      </div>
    </div>
  `;
  document.body.appendChild(overlay);

  const yesBtn = overlay.querySelector("#btn-bat-suit-yes");
  const noBtn = overlay.querySelector("#btn-bat-suit-no");
  if (yesBtn) {
    yesBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      overlay.remove();
      state.wearingBatSuits = !isWearing;
      spawnBatcuevaSparkles();
      if (state.wearingBatSuits) {
        SFX.treasureFanfare();
        showBatcuevaSpeech("¡Qué estilazo! ¡Ahora somos los héroes de la Isla del Mono!", 3200);
        showToast("★ ¡Trajes de superhéroes equipados! Los de pirata están en el perchero ★");
      } else {
        SFX.pickup();
        showBatcuevaSpeech("¡De vuelta a nuestros clásicos trajes de pirata!", 2800);
        showToast("★ Habéis vuelto a poneros los trajes de pirata ★");
      }
    });
  }
  if (noBtn) {
    noBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      SFX.click();
      overlay.remove();
    });
  }
  overlay.addEventListener("click", (e) => { if (e.target === overlay) overlay.remove(); });
}

function closeBatcuevaScene() {
  batcuevaOpen = false;
  batcuevaPendingCb = null;
  if (batcuevaRafId) { cancelAnimationFrame(batcuevaRafId); batcuevaRafId = null; }
  const choice = document.getElementById("batcueva-rack-choice");
  if (choice) choice.remove();
  const overlay = document.getElementById("batcueva-overlay");
  if (overlay) overlay.remove();
  const chapterTag = document.querySelector(".chapter-tag");
  if (chapterTag && state.scene === "cabin") chapterTag.textContent = "Habitación del Capitán";
  if (typeof statusLine !== "undefined" && statusLine) {
    statusLine.innerHTML = `<span class="verb-word">Moverse</span> a...`;
  }
  document.removeEventListener("keydown", onBatcuevaKeydown);
}

function onBatcuevaKeydown(e) {
  if (e.key === "Escape" && batcuevaOpen) {
    e.preventDefault();
    closeBatcuevaScene();
  }
}

function openBatcuevaScene() {
  if (document.getElementById("batcueva-overlay")) return;
  batcuevaOpen = true;
  batcuevaPendingCb = null;
  batcuevaSparkles = [];
  batcuevaLastTs = performance.now();
  batcuevaActors.male   = { id: "male",   x: 720, y: 468, tx: 720, ty: 468, facing: -1, moving: false, stride: 0, curSpeed: 0 };
  batcuevaActors.female = { id: "female", x: 786, y: 472, tx: 786, ty: 472, facing: -1, moving: false, stride: 0, curSpeed: 0 };

  const sceneHost = document.getElementById("scene") || document.body;
  const overlay = document.createElement("div");
  overlay.id = "batcueva-overlay";
  overlay.style.cssText = "position:absolute;inset:0;background:#05080e;z-index:120;overflow:hidden;";
  overlay.innerHTML = `
    <canvas id="batcueva-canvas" width="960" height="540" style="width:100%;height:100%;display:block;cursor:pointer;"></canvas>
    <button id="btn-batcueva-back" type="button" class="pan-edge-btn" style="display:inline-flex;top:12px;left:12px;bottom:auto;right:auto;z-index:122;">◂ Camarote</button>
    <div id="batcueva-hover-label" style="position:absolute;bottom:10px;left:50%;transform:translateX(-50%);background:rgba(8,14,24,0.84);color:#ffe580;padding:5px 14px;border-radius:999px;border:1px solid #6b88ab;font-size:13px;font-family:Georgia,serif;pointer-events:none;opacity:0;transition:opacity 0.14s;z-index:122;"></div>
  `;
  sceneHost.appendChild(overlay);
  document.addEventListener("keydown", onBatcuevaKeydown);

  const chapterTag = document.querySelector(".chapter-tag");
  if (chapterTag) chapterTag.textContent = "Batcueva Secreta · Perchero de Trajes";
  if (typeof statusLine !== "undefined" && statusLine) {
    statusLine.innerHTML = `<span class="verb-word">${state.currentVerb || "Moverse"}</span> a...`;
  }

  const canvas = overlay.querySelector("#batcueva-canvas");
  const backBtn = overlay.querySelector("#btn-batcueva-back");
  const hoverLbl = overlay.querySelector("#batcueva-hover-label");

  if (backBtn) backBtn.addEventListener("click", (e) => { e.stopPropagation(); SFX.click(); closeBatcuevaScene(); });

  function canvasCoords(e) {
    const r = canvas.getBoundingClientRect();
    return {
      x: (e.clientX - r.left) * (960 / r.width),
      y: (e.clientY - r.top) * (540 / r.height)
    };
  }

  function findHotspot(x, y) {
    for (const hs of BATCUEVA_HOTSPOTS) {
      if (x >= hs.x && x <= hs.x + hs.w && y >= hs.y && y <= hs.y + hs.h) return hs;
    }
    return null;
  }

  canvas.addEventListener("mousemove", (e) => {
    const pt = canvasCoords(e);
    const hs = findHotspot(pt.x, pt.y);
    const label = hs
      ? (hs.id === "perchero_trajes" && state.wearingBatSuits ? "Perchero (trajes de pirata)" : hs.name)
      : "";
    if (hoverLbl) {
      if (hs) {
        hoverLbl.textContent = label;
        hoverLbl.style.opacity = "1";
      } else {
        hoverLbl.style.opacity = "0";
      }
    }
    if (typeof statusLine !== "undefined" && statusLine) {
      const verb = state.currentVerb || "Moverse";
      statusLine.innerHTML = hs
        ? `<span class="verb-word">${verb}</span> ${label}`
        : `<span class="verb-word">${verb}</span> a...`;
    }
  });

  canvas.addEventListener("click", (e) => {
    e.stopPropagation();
    const pt = canvasCoords(e);
    const hs = findHotspot(pt.x, pt.y);
    const verb = state.verbLocked ? (state.currentVerb || "Moverse") : "Moverse";
    if (hs) {
      const dest = clampBatcuevaTarget(hs.walkTo.x, hs.walkTo.y);
      batcuevaActors.male.tx = dest.x;
      batcuevaActors.male.ty = dest.y;
      batcuevaPendingCb = () => {
        if (typeof clearSelectedItem === "function") clearSelectedItem();
        state.verbLocked = false;
        if (hs.id === "salir_batcueva") {
          SFX.click();
          closeBatcuevaScene();
        } else if (hs.id === "perchero_trajes") {
          SFX.click();
          if (!state.wearingBatSuits) {
            showBatcuevaSpeech("Bonitos trajes, ¿nos los ponemos?", 2600);
          }
          openBatcuevaRackChoiceModal();
        } else if (hs.id === "batordenador") {
          SFX.pickup();
          showBatcuevaSpeech(
            verb === "Mirar"
              ? "¡El Batordenador pirata! Marca: «Alerta máxima: exceso de grog en el Caribe»."
              : "¡Piiip! El Batordenador no deja tocar nada sin el permiso del Capitán Murciélago.",
            3600
          );
        }
      };
      return;
    }
    // Caminar libremente respetando obstáculos
    batcuevaPendingCb = null;
    const dest = clampBatcuevaTarget(pt.x, pt.y);
    batcuevaActors.male.tx = dest.x;
    batcuevaActors.male.ty = dest.y;
  });

  if (!state.batcuevaIntroSeen) {
    state.batcuevaIntroSeen = true;
    const maleName = (state.chars && state.chars.male && state.chars.male.name) || "Juancalimocho";
    const femaleName = (state.chars && state.chars.female && state.chars.female.name) || "Cristina";
    if (typeof SFX.speakMale === "function") SFX.speakMale();
    showBatcuevaSpeech(`${maleName}: «No soy quien para juzgar al guionista... Pero que c#j!s es esto?»`, 4200);
    setTimeout(() => {
      if (!batcuevaOpen) return;
      if (typeof SFX.speakFemale === "function") SFX.speakFemale();
      showBatcuevaSpeech(`${femaleName}: «En este juego, siempre que haya algo raro... Lo hizo un mago»`, 4200);
    }, 4350);
  } else {
    showBatcuevaSpeech("¡De vuelta en la Batcueva secreta!", 2200);
  }
  drawBatcuevaFrame();
}




