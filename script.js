/* ==========================================================================
   CONECTA PARQUES — INTERACTIVIDAD Y ACCESIBILIDAD (DOM + ARIA-LIVE)
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  const globalAnnouncer = document.getElementById("global-announcer");

  function announce(message) {
    if (!globalAnnouncer) return;
    globalAnnouncer.textContent = "";
    window.setTimeout(() => {
      globalAnnouncer.textContent = message;
    }, 30);
  }

  /* ========================================================================
     1. NAVEGACIÓN ENTRE LOS 3 SEGMENTOS (CON ATRIBUTO hidden)
     ======================================================================== */
  const profileButtons = document.querySelectorAll(".profile-btn");
  const screens = document.querySelectorAll(".segment-screen");

  function switchSegment(targetId) {
    screens.forEach((section) => {
      const isTarget = section.id === targetId;
      section.hidden = !isTarget;
    });

    profileButtons.forEach((btn) => {
      const isSelected = btn.dataset.target === targetId;
      btn.classList.toggle("is-active", isSelected);
      btn.setAttribute("aria-pressed", String(isSelected));
    });

    const activeHeading = document.querySelector(`#${targetId} h1`);
    if (activeHeading) {
      announce(`Pantalla activa: ${activeHeading.textContent}`);
    }
  }

  profileButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      switchSegment(btn.dataset.target);
    });
  });

  /* ========================================================================
     2. PANTALLA 1: RAPIDEZ EN 2 CLICS, IA TRANSPARENTE Y RESERVA EN 1 PASO
     ======================================================================== */
  const s1SearchForm = document.getElementById("s1-search-form");
  const s1SearchInput = document.getElementById("s1-search-input");
  const s1SearchFeedback = document.getElementById("s1-search-feedback");

  const chipDisponible = document.getElementById("chip-disponible");
  const chipCerca = document.getElementById("chip-cerca");
  const chipMasFiltros = document.getElementById("chip-mas-filtros");
  const s1ExtraFilters = document.getElementById("s1-extra-filters");
  const s1ApplyFilters = document.getElementById("s1-apply-filters");
  const s1FilterDistrito = document.getElementById("s1-filter-distrito");
  const s1FilterHorario = document.getElementById("s1-filter-horario");

  const categoryCards = document.querySelectorAll(".category-card");
  const s1AiTitle = document.getElementById("s1-ai-title");
  const s1AiDetails = document.getElementById("s1-ai-details");
  const s1AiBadge = document.getElementById("s1-ai-badge");
  const s1WhyBtn = document.getElementById("s1-why-btn");
  const s1WhyPanel = document.getElementById("s1-why-panel");
  const s1WhyText = document.getElementById("s1-why-text");

  const s1EditFiltersBtn = document.getElementById("s1-edit-filters-btn");
  const s1NotRelevantBtn = document.getElementById("s1-not-relevant-btn");
  const s1ManualListBtn = document.getElementById("s1-manual-list-btn");
  const s1ManualSection = document.getElementById("s1-manual-section");
  const s1RestoreAiBtn = document.getElementById("s1-restore-ai-btn");
  const s1AiCard = document.getElementById("s1-ai-card");

  const s1ReserveBtn = document.getElementById("s1-reserve-btn");
  const s1ConfirmBanner = document.getElementById("s1-confirm-banner");
  const s1ConfirmText = document.getElementById("s1-confirm-text");
  const s1ChangeTimeBtn = document.getElementById("s1-change-time-btn");
  const s1CancelResBtn = document.getElementById("s1-cancel-res-btn");
  const s1TimeEditor = document.getElementById("s1-time-editor");
  const s1NewTime = document.getElementById("s1-new-time");
  const s1SaveTimeBtn = document.getElementById("s1-save-time-btn");

  const s1Suggestions = [
    {
      category: "Fútbol",
      title: "Cancha Sintética Parque Norte",
      place: "Parque Norte",
      details: "A 8 min | Libre hoy 18:00-20:00 | Ocupación: Baja",
      reason: "distancia y tu horario libre 18:00-20:00"
    },
    {
      category: "Yoga",
      title: "Explanada Verde Parque Central",
      place: "Parque Central",
      details: "A 10 min | Libre hoy 18:00-19:30 | Ocupación: Baja",
      reason: "zona silenciosa cercana y tu horario libre 18:00-20:00"
    },
    {
      category: "Ciclismo",
      title: "Circuito Ciclovía Alameda Sur",
      place: "Alameda Sur",
      details: "A 12 min | Libre hoy 18:00-21:00 | Ocupación: Media",
      reason: "ruta iluminada segura y tu horario libre 18:00-20:00"
    }
  ];

  let currentSuggestionIndex = 0;
  let currentReservationPlace = "Parque Norte";
  let currentReservationSlot = "Hoy 18:00-19:00";

  function renderSuggestion(index, badgeLabel = "Sugerido por IA") {
    const item = s1Suggestions[index];
    s1AiTitle.textContent = item.title;
    s1AiDetails.textContent = item.details;
    s1AiBadge.textContent = badgeLabel;
    s1WhyText.innerHTML = `<strong>Criterio de sugerencia:</strong> ${item.reason}.`;
    currentReservationPlace = item.place;
  }

  // Buscador Pantalla 1
  s1SearchForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const query = s1SearchInput.value.trim().toLowerCase();
    if (!query) {
      s1SearchFeedback.textContent = "Mostrando todos los espacios disponibles cerca de ti.";
      return;
    }

    const foundIndex = s1Suggestions.findIndex(
      (item) =>
        item.title.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query)
    );

    if (foundIndex !== -1) {
      currentSuggestionIndex = foundIndex;
      renderSuggestion(foundIndex, "Coincidencia exacta");
      s1AiCard.hidden = false;
      s1SearchFeedback.textContent = `Resultado encontrado para "${s1SearchInput.value.trim()}": ${s1Suggestions[foundIndex].title}.`;
    } else {
      s1SearchFeedback.textContent = `No hay coincidencia exacta para "${s1SearchInput.value.trim()}". Se mantiene la opción más cercana disponible.`;
    }
  });

  // Chips de filtro rápido
  function toggleChip(chipBtn, activePrefix) {
    const isActive = chipBtn.getAttribute("aria-pressed") === "true";
    const nextState = !isActive;
    chipBtn.setAttribute("aria-pressed", String(nextState));
    chipBtn.classList.toggle("is-active", nextState);
    const cleanText = chipBtn.textContent.replace("✓ ", "").trim();
    chipBtn.textContent = nextState ? `✓ ${cleanText}` : cleanText;
    s1SearchFeedback.textContent = `Filtro "${cleanText}" ${nextState ? "activado" : "desactivado"}.`;
    if (activePrefix) announce(s1SearchFeedback.textContent);
  }

  chipDisponible.addEventListener("click", () => toggleChip(chipDisponible, true));
  chipCerca.addEventListener("click", () => toggleChip(chipCerca, true));

  function toggleExtraFilters(forceOpen) {
    const willOpen = typeof forceOpen === "boolean" ? forceOpen : s1ExtraFilters.hidden;
    s1ExtraFilters.hidden = !willOpen;
    chipMasFiltros.setAttribute("aria-expanded", String(willOpen));
    if (willOpen) {
      s1FilterDistrito.focus();
    }
  }

  chipMasFiltros.addEventListener("click", () => toggleExtraFilters());
  s1EditFiltersBtn.addEventListener("click", () => toggleExtraFilters(true));

  s1ApplyFilters.addEventListener("click", () => {
    const horario = s1FilterHorario.value;
    const zonaTexto = s1FilterDistrito.options[s1FilterDistrito.selectedIndex].text;
    s1AiDetails.textContent = `${zonaTexto.split("(")[1] ? zonaTexto.split("(")[1].replace(")", "") : "A 8 min"} | Libre ${horario} | Ocupación: Baja`;
    s1WhyText.innerHTML = `<strong>Criterio de sugerencia:</strong> distancia y tu horario libre ${horario}.`;
    s1SearchFeedback.textContent = `Filtros actualizados: ${zonaTexto}, horario ${horario}.`;
    toggleExtraFilters(false);
  });

  // Tarjetas de categoría (Fútbol, Yoga, Ciclismo)
  categoryCards.forEach((card) => {
    card.addEventListener("click", () => {
      const selectedCategory = card.dataset.category;

      categoryCards.forEach((other) => {
        const isCurrent = other === card;
        other.classList.toggle("is-selected", isCurrent);
        other.setAttribute("aria-pressed", String(isCurrent));
      });

      const matchIndex = s1Suggestions.findIndex((s) => s.category === selectedCategory);
      if (matchIndex !== -1) {
        currentSuggestionIndex = matchIndex;
        renderSuggestion(matchIndex, `Sugerido por IA · ${selectedCategory}`);
        s1AiCard.hidden = false;
        s1SearchFeedback.textContent = `Categoría seleccionada: ${selectedCategory}. Mostrando ${s1Suggestions[matchIndex].title}.`;
        announce(s1SearchFeedback.textContent);
      }
    });
  });

  // Botón "¿Por qué?" (transparencia IA)
  s1WhyBtn.addEventListener("click", () => {
    const isExpanded = s1WhyBtn.getAttribute("aria-expanded") === "true";
    s1WhyBtn.setAttribute("aria-expanded", String(!isExpanded));
    s1WhyPanel.hidden = isExpanded;
  });

  // Botón "No es relevante" (oculta sugerencia actual y muestra alternativa)
  s1NotRelevantBtn.addEventListener("click", () => {
    currentSuggestionIndex = (currentSuggestionIndex + 1) % s1Suggestions.length;
    renderSuggestion(currentSuggestionIndex, "Alternativa sugerida");
    s1SearchFeedback.textContent = `Sugerencia anterior ocultada. Mostrando alternativa: ${s1Suggestions[currentSuggestionIndex].title}.`;
    announce(s1SearchFeedback.textContent);
  });

  // Botón "Ver listado manual" (muestra lista sin IA)
  s1ManualListBtn.addEventListener("click", () => {
    const isExpanded = s1ManualListBtn.getAttribute("aria-expanded") === "true";
    const showManual = !isExpanded;
    s1ManualListBtn.setAttribute("aria-expanded", String(showManual));
    s1ManualSection.hidden = !showManual;
    s1AiCard.hidden = showManual;
    if (showManual) {
      announce("Mostrando listado manual de espacios sin sugerencias de IA.");
    }
  });

  s1RestoreAiBtn.addEventListener("click", () => {
    s1ManualSection.hidden = true;
    s1AiCard.hidden = false;
    s1ManualListBtn.setAttribute("aria-expanded", "false");
    s1AiTitle.focus();
  });

  document.querySelectorAll(".s1-manual-pick").forEach((btn) => {
    btn.addEventListener("click", () => {
      const chosenSpace = btn.dataset.space;
      const chosenPlace = btn.dataset.place;
      s1AiTitle.textContent = chosenSpace;
      s1AiBadge.textContent = "Selección manual";
      currentReservationPlace = chosenPlace;
      s1ManualSection.hidden = true;
      s1AiCard.hidden = false;
      s1ManualListBtn.setAttribute("aria-expanded", "false");
      s1ReserveBtn.focus();
      announce(`Espacio elegido manualmente: ${chosenSpace}.`);
    });
  });

  // CTA Principal Pantalla 1: "Reservar en 1 paso" -> "Confirmando..." -> Banner
  s1ReserveBtn.addEventListener("click", () => {
    s1ReserveBtn.disabled = true;
    s1ReserveBtn.textContent = "Confirmando...";
    s1ReserveBtn.setAttribute("aria-busy", "true");

    window.setTimeout(() => {
      s1ReserveBtn.disabled = false;
      s1ReserveBtn.textContent = "Reservar en 1 paso";
      s1ReserveBtn.removeAttribute("aria-busy");

      s1ConfirmText.textContent = `(✓) RESERVA CONFIRMADA #402 | ${currentReservationSlot} | ${currentReservationPlace}`;
      s1ConfirmBanner.hidden = false;
      s1TimeEditor.hidden = true;
      s1ConfirmBanner.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }, 600);
  });

  s1ChangeTimeBtn.addEventListener("click", () => {
    s1TimeEditor.hidden = !s1TimeEditor.hidden;
    if (!s1TimeEditor.hidden) {
      s1NewTime.focus();
    }
  });

  s1SaveTimeBtn.addEventListener("click", () => {
    currentReservationSlot = s1NewTime.value;
    s1ConfirmText.textContent = `(✓) RESERVA CONFIRMADA #402 | ${currentReservationSlot} | ${currentReservationPlace}`;
    s1TimeEditor.hidden = true;
    announce(`Horario actualizado a ${currentReservationSlot}.`);
  });

  s1CancelResBtn.addEventListener("click", () => {
    s1ConfirmText.textContent = "Reserva #402 cancelada correctamente. El espacio vuelve a estar disponible.";
    s1TimeEditor.hidden = true;
    announce("Reserva cancelada.");
  });

  /* ========================================================================
     3. PANTALLA 2: LOGÍSTICA GRUPAL, ACORDEÓN, REPORTE Y COMPARTIR FICHA
     ======================================================================== */
  const s2FilterTabs = document.querySelectorAll(".filter-tab");
  const s2ClearFilters = document.getElementById("s2-clear-filters");
  const s2BackComparator = document.getElementById("s2-back-comparator");
  const s2FilterStatus = document.getElementById("s2-filter-status");

  const s2SourceBtn = document.getElementById("s2-source-btn");
  const s2SourcePanel = document.getElementById("s2-source-panel");
  const s2AccordionBtn = document.getElementById("s2-accordion-btn");
  const s2AccordionPanel = document.getElementById("s2-accordion-panel");

  const s2ReportBtn = document.getElementById("s2-report-btn");
  const s2ReportPanel = document.getElementById("s2-report-panel");
  const s2ReportForm = document.getElementById("s2-report-form");
  const s2ReportInput = document.getElementById("s2-report-input");
  const s2ReportStatus = document.getElementById("s2-report-status");

  const s2ManualBtn = document.getElementById("s2-manual-btn");
  const s2ManualPanel = document.getElementById("s2-manual-panel");

  const s2DownloadBtn = document.getElementById("s2-download-btn");
  const s2ShareBtn = document.getElementById("s2-share-btn");
  const s2ShareStatus = document.getElementById("s2-share-status");

  const filterMessages = {
    grupos: "Mostrando recintos filtrados por: Aptos para grupos (Parque Zonal Huiracocha destacado).",
    distrito: "Mostrando recintos filtrados por: Distrito San Juan de Lurigancho (Parque Zonal Huiracocha).",
    costo: "Mostrando recintos filtrados por: Costo accesible hasta S/ 5 por persona."
  };

  s2FilterTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      s2FilterTabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle("is-active", active);
        t.setAttribute("aria-selected", String(active));
      });
      const filterKey = tab.dataset.filter;
      s2FilterStatus.textContent = filterMessages[filterKey] || "Filtro aplicado.";
    });
  });

  s2ClearFilters.addEventListener("click", () => {
    s2FilterTabs.forEach((t, idx) => {
      const isFirst = idx === 0;
      t.classList.toggle("is-active", isFirst);
      t.setAttribute("aria-selected", String(isFirst));
    });
    s2FilterStatus.textContent = "Filtros restablecidos al criterio predeterminado: Aptos para grupos.";
  });

  s2BackComparator.addEventListener("click", () => {
    const comparatorSection = document.getElementById("s2-traslado-costos");
    comparatorSection.scrollIntoView({ behavior: "smooth", block: "start" });
    announce("Desplazado al panel comparativo de 3 columnas.");
  });

  s2SourceBtn.addEventListener("click", () => {
    const isExpanded = s2SourceBtn.getAttribute("aria-expanded") === "true";
    s2SourceBtn.setAttribute("aria-expanded", String(!isExpanded));
    s2SourcePanel.hidden = isExpanded;
  });

  s2AccordionBtn.addEventListener("click", () => {
    const isExpanded = s2AccordionBtn.getAttribute("aria-expanded") === "true";
    const nextOpen = !isExpanded;
    s2AccordionBtn.setAttribute("aria-expanded", String(nextOpen));
    s2AccordionPanel.hidden = !nextOpen;
    s2AccordionBtn.textContent = nextOpen ? "- Ocultar detalles" : "+ Acordeón detalles";
  });

  s2ReportBtn.addEventListener("click", () => {
    const isExpanded = s2ReportBtn.getAttribute("aria-expanded") === "true";
    s2ReportBtn.setAttribute("aria-expanded", String(!isExpanded));
    s2ReportPanel.hidden = isExpanded;
    if (!isExpanded) {
      s2ReportInput.focus();
    }
  });

  s2ReportForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const detail = s2ReportInput.value.trim();
    if (!detail) {
      s2ReportStatus.textContent = "(!) Describe brevemente el dato que requiere corrección.";
      return;
    }
    s2ReportStatus.textContent = "(✓) Gracias. Tu reporte fue registrado para revisión municipal (simulado).";
    s2ReportInput.value = "";
  });

  s2ManualBtn.addEventListener("click", () => {
    const isExpanded = s2ManualBtn.getAttribute("aria-expanded") === "true";
    s2ManualBtn.setAttribute("aria-expanded", String(!isExpanded));
    s2ManualPanel.hidden = isExpanded;
  });

  // Descargar ficha resumida en texto plano
  s2DownloadBtn.addEventListener("click", () => {
    const resumen = [
      "CONECTA PARQUES — FICHA RESUMIDA VIGENTE",
      "Recinto: Parque Zonal Huiracocha (Verificado hoy 09:30)",
      "Aforo disponible: 18/30 | Accesibilidad física: Rampa/Baño",
      "Traslado: 25 min en bus",
      "Costo: S/ 5 por persona",
      "Restricciones: Solo mayores de 12 años / Requiere DNI al ingreso",
      "Reglas: Ingreso grupal S/ 5 por persona; zonas de parrilla habilitadas hasta las 17:00."
    ].join("\n");

    const blob = new Blob([resumen], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "ficha-parque-zonal-huiracocha.txt";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    s2ShareStatus.hidden = false;
    s2ShareStatus.innerHTML = `<p class="confirm-message">(✓) Ficha resumida descargada en tu dispositivo (ficha-parque-zonal-huiracocha.txt).</p>`;
  });

  // CTA Principal Pantalla 2: Compartir ficha vigente
  s2ShareBtn.addEventListener("click", () => {
    const shareUrl = "https://conectaparques.pe/ficha/huiracocha?verificado=0930";

    const showCopiedFeedback = (copiedReal) => {
      s2ShareStatus.hidden = false;
      s2ShareStatus.innerHTML = `<p class="confirm-message">(✓) Enlace vigente ${copiedReal ? "copiado al portapapeles" : "listo para compartir"}: ${shareUrl}</p>`;
    };

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(shareUrl).then(
        () => showCopiedFeedback(true),
        () => showCopiedFeedback(false)
      );
    } else {
      showCopiedFeedback(false);
    }
  });

  /* ========================================================================
     4. PANTALLA 3: LECTURA SIMPLE, GUÍA POR VOZ Y VALIDACIÓN INMEDIATA
     ======================================================================== */
  const s3NavAyuda = document.getElementById("s3-nav-ayuda");
  const s3HelpPanel = document.getElementById("s3-help-panel");
  const s3Progress = document.getElementById("s3-progress");
  const s3SummaryText = document.getElementById("s3-summary-text");

  const s3ActivityBtns = document.querySelectorAll(".s3-activity-btn");
  const s3MicBtn = document.getElementById("s3-mic-btn");
  const s3SpeakBtn = document.getElementById("s3-speak-btn");
  const s3VoiceStatus = document.getElementById("s3-voice-status");
  const s3VoiceText = document.getElementById("s3-voice-text");
  const s3EditVoiceBtn = document.getElementById("s3-edit-voice-btn");
  const s3ManualModeBtn = document.getElementById("s3-manual-mode-btn");

  const s3Form = document.getElementById("s3-form");
  const s3TimeRadios = document.querySelectorAll('input[name="s3-hora"]');
  const s3Nombre = document.getElementById("s3-nombre");
  const s3NombreStatus = document.getElementById("s3-nombre-status");
  const s3Telefono = document.getElementById("s3-telefono");
  const s3TelefonoStatus = document.getElementById("s3-telefono-status");

  const s3PrevBtn = document.getElementById("s3-prev-btn");
  const s3ExitBtn = document.getElementById("s3-exit-btn");
  const s3FinalStatus = document.getElementById("s3-final-status");

  let s3SelectedActivity = "Caminar";
  let s3SelectedPlace = "Parque Central";
  let s3SelectedTime = "10:00 a. m.";
  let isListening = false;

  function updateSimpleSummary() {
    s3SummaryText.innerHTML = `<strong>Resumen elegido:</strong> Lugar: ${s3SelectedPlace} | Hora: ${s3SelectedTime} (${s3SelectedActivity})`;
  }

  // Ayuda paso a paso
  s3NavAyuda.addEventListener("click", () => {
    const isExpanded = s3NavAyuda.getAttribute("aria-expanded") === "true";
    s3NavAyuda.setAttribute("aria-expanded", String(!isExpanded));
    s3HelpPanel.hidden = isExpanded;
  });

  // Selección de actividad grande (3 botones)
  s3ActivityBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      s3ActivityBtns.forEach((other) => {
        const isSelected = other === btn;
        other.classList.toggle("is-selected", isSelected);
        other.setAttribute("aria-pressed", String(isSelected));
      });

      s3SelectedActivity = btn.dataset.activity;
      s3SelectedPlace = btn.dataset.place;
      s3Progress.textContent = "Paso 2 de 2";
      updateSimpleSummary();
      announce(`Elegiste ${s3SelectedActivity} en ${s3SelectedPlace}. Ahora estás en el paso 2 de 2.`);
    });
  });

  // Simulación multimodal: Hablar (Mic)
  const sampleVoicePhrases = [
    "Quiero caminar mañana a las 10 de la mañana",
    "Quiero ir a talleres a las 9 de la mañana",
    "Quiero participar en juegos a las 10 de la mañana"
  ];
  let phraseIndex = 0;

  function applyVoiceTextToSummary(text) {
    const lower = text.toLowerCase();
    if (lower.includes("9")) {
      s3SelectedTime = "9:00 a. m.";
      document.getElementById("s3-hora-9").checked = true;
    } else if (lower.includes("10")) {
      s3SelectedTime = "10:00 a. m.";
      document.getElementById("s3-hora-10").checked = true;
    }

    if (lower.includes("taller")) {
      s3SelectedActivity = "Talleres";
      s3SelectedPlace = "Casa del Vecino — Parque Central";
    } else if (lower.includes("juego")) {
      s3SelectedActivity = "Juegos";
      s3SelectedPlace = "Parque Central — Zona de Mesas";
    } else {
      s3SelectedActivity = "Caminar";
      s3SelectedPlace = "Parque Central";
    }

    s3ActivityBtns.forEach((btn) => {
      const match = btn.dataset.activity === s3SelectedActivity;
      btn.classList.toggle("is-selected", match);
      btn.setAttribute("aria-pressed", String(match));
    });

    updateSimpleSummary();
  }

  s3MicBtn.addEventListener("click", () => {
    isListening = !isListening;
    s3MicBtn.setAttribute("aria-pressed", String(isListening));

    if (isListening) {
      s3VoiceStatus.innerHTML = `Estado de voz: <strong>Escuchando...</strong> Habla despacio y claro.`;
      window.setTimeout(() => {
        phraseIndex = (phraseIndex + 1) % sampleVoicePhrases.length;
        const captured = sampleVoicePhrases[phraseIndex];
        s3VoiceText.value = captured;
        applyVoiceTextToSummary(captured);
        s3VoiceStatus.innerHTML = `Estado de voz: <strong>Listo. Entendimos tu pedido.</strong> Revisa el cuadro de abajo.`;
        isListening = false;
        s3MicBtn.setAttribute("aria-pressed", "false");
        s3Progress.textContent = "Paso 2 de 2";
      }, 900);
    } else {
      s3VoiceStatus.innerHTML = `Estado de voz: <strong>Micrófono en pausa.</strong>`;
    }
  });

  // Simulación multimodal: Escuchar (Altavoz)
  s3SpeakBtn.addEventListener("click", () => {
    const messageToRead = `Resumen elegido. Actividad: ${s3SelectedActivity}. Lugar: ${s3SelectedPlace}. Hora: ${s3SelectedTime}. Revisa tu nombre y teléfono y toca Confirmar.`;
    s3VoiceStatus.innerHTML = `Estado de voz: <strong>Leyendo en voz alta...</strong> "${messageToRead}"`;

    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(messageToRead);
      utterance.lang = "es-PE";
      utterance.rate = 0.92;
      window.speechSynthesis.speak(utterance);
    }
  });

  // Botón Editar texto entendido por voz
  s3EditVoiceBtn.addEventListener("click", () => {
    const isReadOnly = s3VoiceText.hasAttribute("readonly");
    if (isReadOnly) {
      s3VoiceText.removeAttribute("readonly");
      s3VoiceText.focus();
      s3EditVoiceBtn.textContent = "Guardar texto";
      s3VoiceStatus.innerHTML = `Estado de voz: <strong>Editando texto manualmente.</strong>`;
    } else {
      s3VoiceText.setAttribute("readonly", "readonly");
      s3EditVoiceBtn.textContent = "Editar";
      applyVoiceTextToSummary(s3VoiceText.value);
      s3VoiceStatus.innerHTML = `Estado de voz: <strong>(✓) Texto guardado y aplicado al resumen.</strong>`;
    }
  });

  // Volver a modo manual
  s3ManualModeBtn.addEventListener("click", () => {
    isListening = false;
    s3MicBtn.setAttribute("aria-pressed", "false");
    s3VoiceText.setAttribute("readonly", "readonly");
    s3EditVoiceBtn.textContent = "Editar";
    s3VoiceStatus.innerHTML = `Estado de voz: <strong>Modo manual activo.</strong> Usa los botones grandes de arriba.`;
    s3ActivityBtns[0].focus();
  });

  // Radios de horario
  s3TimeRadios.forEach((radio) => {
    radio.addEventListener("change", () => {
      if (radio.checked) {
        s3SelectedTime = radio.value;
        s3Progress.textContent = "Paso 2 de 2";
        updateSimpleSummary();
      }
    });
  });

  // Validación en tiempo real (texto + ícono, sin depender solo del color)
  function validateNombre() {
    const value = s3Nombre.value.trim();
    const isValid = value.length >= 3 && /^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/.test(value);

    if (isValid) {
      s3NombreStatus.textContent = "(✓) Listo";
      s3NombreStatus.className = "validation-msg is-valid";
      s3Nombre.setAttribute("aria-invalid", "false");
      return true;
    }

    s3NombreStatus.textContent = "(!) Escribe tu nombre y apellido (solo letras)";
    s3NombreStatus.className = "validation-msg is-error";
    s3Nombre.setAttribute("aria-invalid", "true");
    return false;
  }

  function validateTelefono() {
    const digits = s3Telefono.value.replace(/\D/g, "");
    const isValid = digits.length === 9;

    if (isValid) {
      s3TelefonoStatus.textContent = "(✓) Listo";
      s3TelefonoStatus.className = "validation-msg is-valid";
      s3Telefono.setAttribute("aria-invalid", "false");
      return true;
    }

    s3TelefonoStatus.textContent = "(!) Escribe 9 números (ejemplo: 987 654 321)";
    s3TelefonoStatus.className = "validation-msg is-error";
    s3Telefono.setAttribute("aria-invalid", "true");
    return false;
  }

  s3Nombre.addEventListener("input", validateNombre);
  s3Telefono.addEventListener("input", validateTelefono);

  // Botones de pie Pantalla 3
  s3PrevBtn.addEventListener("click", () => {
    s3Progress.textContent = "Paso 1 de 2";
    s3FinalStatus.hidden = true;
    s3ActivityBtns[0].focus();
    announce("Volviste al paso 1 de 2 para elegir tu actividad.");
  });

  s3ExitBtn.addEventListener("click", () => {
    s3SelectedActivity = "Caminar";
    s3SelectedPlace = "Parque Central";
    s3SelectedTime = "10:00 a. m.";
    document.getElementById("s3-hora-10").checked = true;
    s3Progress.textContent = "Paso 1 de 2";
    updateSimpleSummary();
    s3FinalStatus.hidden = false;
    s3FinalStatus.innerHTML = `<p class="confirm-message">Saliste sin guardar cambios. Puedes empezar de nuevo cuando quieras.</p>`;
  });

  // CTA Principal Pantalla 3: Confirmar
  s3Form.addEventListener("submit", (event) => {
    event.preventDefault();
    const okNombre = validateNombre();
    const okTelefono = validateTelefono();

    if (!okNombre) {
      s3Nombre.focus();
      s3FinalStatus.hidden = false;
      s3FinalStatus.innerHTML = `<p class="confirm-message">(!) Por favor revisa tu nombre antes de confirmar.</p>`;
      return;
    }

    if (!okTelefono) {
      s3Telefono.focus();
      s3FinalStatus.hidden = false;
      s3FinalStatus.innerHTML = `<p class="confirm-message">(!) Por favor revisa tu teléfono (9 números) antes de confirmar.</p>`;
      return;
    }

    s3Progress.textContent = "Paso 2 de 2 (Completado)";
    s3FinalStatus.hidden = false;
    s3FinalStatus.innerHTML = `<p class="confirm-message">(✓) ¡LISTO, ${s3Nombre.value.trim().toUpperCase()}! Quedó anotado: ${s3SelectedActivity} en ${s3SelectedPlace} a las ${s3SelectedTime}. Te avisaremos al ${s3Telefono.value.trim()}.</p>`;
    s3FinalStatus.scrollIntoView({ behavior: "smooth", block: "nearest" });
  });
});