document.addEventListener('DOMContentLoaded', () => {
    const WHATSAPP_NUMERO = '5511999999999';

    // =========================================================
    // 1. MENU MOBILE E ROLAGEM DO HEADER
    // =========================================================
    const header = document.getElementById('header');
    const menuToggle = document.getElementById('menu-toggle');
    const navContent = document.getElementById('nav-content');
    const navItems = document.querySelectorAll('.nav-item');

    const atualizarHeader = () => {
        if (!header) return;
        header.classList.toggle('scrolled', window.scrollY > 30);
    };

    window.addEventListener('scroll', atualizarHeader, { passive: true });
    atualizarHeader();

    if (menuToggle && navContent) {
        menuToggle.addEventListener('click', () => {
            const aberto = navContent.classList.toggle('open');
            const icone = menuToggle.querySelector('i');
            if (icone) {
                icone.className = aberto ? 'ph ph-x' : 'ph ph-list';
            }
            menuToggle.setAttribute('aria-label', aberto ? 'Fechar menu' : 'Abrir menu');
        });

        navItems.forEach((link) => {
            link.addEventListener('click', () => {
                if (navContent.classList.contains('open')) {
                    navContent.classList.remove('open');
                    const icone = menuToggle.querySelector('i');
                    if (icone) icone.className = 'ph ph-list';
                    menuToggle.setAttribute('aria-label', 'Abrir menu');
                }
            });
        });
    }

    // =========================================================
    // 2. ANIMAÇÕES DE ENTRADA (INTERSECTION OBSERVER)
    // =========================================================
    const observarElementos = (seletor, atrasoBase = 0, incremento = 120) => {
        const elementos = document.querySelectorAll(seletor);
        if (!elementos.length) return;

        if (!('IntersectionObserver' in window)) {
            elementos.forEach((el) => el.classList.add('visivel'));
            return;
        }

        const observer = new IntersectionObserver(
            (entries, obs) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        const index = Array.from(elementos).indexOf(entry.target);
                        const delay = atrasoBase + Math.max(index, 0) * incremento;
                        setTimeout(() => entry.target.classList.add('visivel'), delay);
                        obs.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.12 }
        );

        elementos.forEach((el) => observer.observe(el));
    };

    observarElementos('[data-animate]', 50, 120);
    observarElementos('[data-sobre-anim]', 60, 140);
    observarElementos('[data-atuacao-anim]', 60, 140);
    observarElementos('[data-contato-anim]', 60, 140);

    // =========================================================
    // 3. GALERIA DE TRIBUNAIS E ÁREAS INTERATIVAS (SEÇÃO SOBRE)
    // =========================================================
    const thumbBtns = document.querySelectorAll('.thumb-btn');
    const tribunalImg = document.getElementById('tribunal-img-principal');
    const tribunalBadge = document.getElementById('tribunal-badge');
    const tribunalLegenda = document.getElementById('tribunal-legenda-texto');

    thumbBtns.forEach((btn) => {
        btn.addEventListener('click', () => {
            thumbBtns.forEach((b) => b.classList.remove('active'));
            btn.classList.add('active');

            const novaSrc = btn.dataset.src;
            const novoBadge = btn.dataset.badge;
            const novaLegenda = btn.dataset.legenda;

            if (tribunalImg && novaSrc) {
                tribunalImg.style.opacity = '0.35';
                setTimeout(() => {
                    tribunalImg.src = novaSrc;
                    tribunalImg.style.opacity = '1';
                }, 140);
            }
            if (tribunalBadge && novoBadge) tribunalBadge.textContent = novoBadge;
            if (tribunalLegenda && novaLegenda) tribunalLegenda.textContent = novaLegenda;
        });
    });

    const detalhesAreas = {
        familia: {
            titulo: 'Direito de Família',
            badge: 'Atendimento Humanizado',
            texto: 'Orientação cuidadosa e estratégica em questões familiares, priorizando clareza, prevenção de desgastes e proteção dos direitos envolvidos.'
        },
        civil: {
            titulo: 'Direito Civil',
            badge: 'Segurança Jurídica',
            texto: 'Análise, elaboração e revisão de contratos, cobranças, responsabilidade civil e defesa de interesses patrimoniais com rigor técnico.'
        },
        trabalhista: {
            titulo: 'Direito Trabalhista',
            badge: 'Defesa de Direitos',
            texto: 'Atuação objetiva em verbas rescisórias, jornada, reconhecimento de vínculo e orientações preventivas nas relações de trabalho.'
        },
        previdenciario: {
            titulo: 'Direito Previdenciário',
            badge: 'Planejamento & Benefícios',
            texto: 'Acompanhamento de aposentadorias, pensões, auxílios e revisões junto ao INSS e na Justiça, com análise documental criteriosa.'
        },
        consumidor: {
            titulo: 'Direito do Consumidor',
            badge: 'Resolução Ágil',
            texto: 'Proteção contra cobranças indevidas, negativação irregular, atrasos, vícios de produto ou falhas na prestação de serviços.'
        }
    };

    const areaCards = document.querySelectorAll('.area-card');
    const detalheBox = document.getElementById('area-detalhe-box');
    const detalheTitulo = document.getElementById('area-detalhe-titulo');
    const detalheBadge = detalheBox ? detalheBox.querySelector('.area-badge') : null;
    const detalheTexto = document.getElementById('area-detalhe-texto');

    const selecionarAreaSobre = (chave) => {
        const info = detalhesAreas[chave];
        if (!info) return;

        areaCards.forEach((card) => {
            const ativa = card.dataset.area === chave;
            card.classList.toggle('active', ativa);
            card.setAttribute('aria-selected', ativa ? 'true' : 'false');
        });

        if (detalheBox) detalheBox.classList.add('trocando');
        setTimeout(() => {
            if (detalheTitulo) detalheTitulo.textContent = info.titulo;
            if (detalheBadge) detalheBadge.textContent = info.badge;
            if (detalheTexto) detalheTexto.textContent = info.texto;
            if (detalheBox) detalheBox.classList.remove('trocando');
        }, 120);
    };

    areaCards.forEach((card) => {
        card.addEventListener('click', () => {
            selecionarAreaSobre(card.dataset.area);
        });
    });

    // =========================================================
    // 4. CARROSSEL DE ÁREAS DE ATUAÇÃO + SPOTLIGHT
    // =========================================================
    const trilho = document.getElementById('atuacao-trilho');
    const btnEsq = document.getElementById('btn-area-esq');
    const btnDir = document.getElementById('btn-area-dir');
    const cardsAtuacao = document.querySelectorAll('.atuacao-card');

    const obterPassoCarrossel = () => {
        if (!trilho) return 320;
        const primeiroCard = trilho.querySelector('.atuacao-card');
        if (!primeiroCard) return 320;
        const estilo = window.getComputedStyle(trilho);
        const gap = parseFloat(estilo.gap) || 20;
        return primeiroCard.getBoundingClientRect().width + gap;
    };

    const atualizarSetas = () => {
        if (!trilho || !btnEsq || !btnDir) return;
        const maxScroll = trilho.scrollWidth - trilho.clientWidth - 2;
        btnEsq.disabled = trilho.scrollLeft <= 2;
        btnDir.disabled = trilho.scrollLeft >= maxScroll;
    };

    if (trilho && btnEsq && btnDir) {
        btnEsq.addEventListener('click', () => {
            trilho.scrollBy({ left: -obterPassoCarrossel(), behavior: 'smooth' });
        });

        btnDir.addEventListener('click', () => {
            trilho.scrollBy({ left: obterPassoCarrossel(), behavior: 'smooth' });
        });

        trilho.addEventListener('scroll', atualizarSetas, { passive: true });
        window.addEventListener('resize', atualizarSetas, { passive: true });
        setTimeout(atualizarSetas, 150);
    }

    cardsAtuacao.forEach((card) => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            card.style.setProperty('--mouse-x', `${x}px`);
            card.style.setProperty('--mouse-y', `${y}px`);
        });
    });

    // =========================================================
    // 5. FORMULÁRIO DE MENSAGEM DIRECIONADA INTERATIVO
    // =========================================================
    const formWhats = document.getElementById('form-whatsapp-direto');
    const inputNome = document.getElementById('cliente-nome');
    const textareaResumo = document.getElementById('cliente-resumo');
    const contadorCaracteres = document.getElementById('contador-caracteres');
    const chipsTipo = document.querySelectorAll('#chips-tipo .chip-tipo');
    const chipsAreas = document.querySelectorAll('#chips-areas .chip-area');
    const sugestaoBtns = document.querySelectorAll('.sugestao-btn');
    const previaTexto = document.getElementById('previa-mensagem-texto');
    const btnLimpar = document.getElementById('btn-limpar-form');

    let tipoSelecionado = 'Agendar Consulta';
    let areaSelecionada = 'Direito de Família';

    const escaparHtml = (str) =>
        str
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;');

    const montarMensagemTexto = () => {
        const nome = inputNome ? inputNome.value.trim() : '';
        const resumo = textareaResumo ? textareaResumo.value.trim() : '';

        let msg = `Olá, Dra. Juliana Mendes!`;
        if (nome) msg += ` Meu nome é ${nome}.`;
        msg += ` Gostaria de realizar um *${tipoSelecionado}* sobre *${areaSelecionada}*.`;
        if (resumo) msg += `\n\nDetalhes: ${resumo}`;

        return msg;
    };

    const atualizarPreviaEContador = () => {
        const nome = inputNome ? inputNome.value.trim() : '';
        const resumo = textareaResumo ? textareaResumo.value.trim() : '';
        const qtd = textareaResumo ? textareaResumo.value.length : 0;
        const max = textareaResumo ? textareaResumo.maxLength || 280 : 280;

        if (contadorCaracteres) {
            contadorCaracteres.textContent = `${qtd} / ${max}`;
        }

        if (previaTexto) {
            const saudacaoNome = nome ? ` Meu nome é <strong>${escaparHtml(nome)}</strong>.` : '';
            const linhaResumo = resumo
                ? `<br><br><strong>Detalhes:</strong> ${escaparHtml(resumo)}`
                : '';

            previaTexto.innerHTML = `Olá, Dra. Juliana Mendes!${saudacaoNome} Gostaria de realizar um <strong>${escaparHtml(tipoSelecionado)}</strong> sobre <strong>${escaparHtml(areaSelecionada)}</strong>.${linhaResumo}`;
        }
    };

    chipsTipo.forEach((chip) => {
        chip.addEventListener('click', () => {
            chipsTipo.forEach((c) => c.classList.remove('active'));
            chip.classList.add('active');
            tipoSelecionado = chip.dataset.tipo || 'Agendar Consulta';
            atualizarPreviaEContador();
        });
    });

    chipsAreas.forEach((chip) => {
        chip.addEventListener('click', () => {
            chipsAreas.forEach((c) => c.classList.remove('active'));
            chip.classList.add('active');
            areaSelecionada = chip.dataset.valor || 'Direito de Família';
            atualizarPreviaEContador();
        });
    });

    sugestaoBtns.forEach((btn) => {
        btn.addEventListener('click', () => {
            if (!textareaResumo) return;
            const textoSugestao = btn.dataset.texto || '';
            const atual = textareaResumo.value.trim();
            const max = textareaResumo.maxLength || 280;

            const combinado = atual ? `${atual} ${textoSugestao}` : textoSugestao;
            textareaResumo.value = combinado.slice(0, max);
            textareaResumo.focus();
            atualizarPreviaEContador();
        });
    });

    if (inputNome) {
        inputNome.addEventListener('input', atualizarPreviaEContador);
    }

    if (textareaResumo) {
        textareaResumo.addEventListener('input', atualizarPreviaEContador);
    }

    if (btnLimpar) {
        btnLimpar.addEventListener('click', () => {
            if (inputNome) inputNome.value = '';
            if (textareaResumo) textareaResumo.value = '';

            chipsTipo.forEach((c, idx) => c.classList.toggle('active', idx === 0));
            tipoSelecionado = chipsTipo[0]?.dataset.tipo || 'Agendar Consulta';

            chipsAreas.forEach((c, idx) => c.classList.toggle('active', idx === 0));
            areaSelecionada = chipsAreas[0]?.dataset.valor || 'Direito de Família';

            atualizarPreviaEContador();
            if (inputNome) inputNome.focus();
        });
    }

    if (formWhats) {
        formWhats.addEventListener('submit', (e) => {
            e.preventDefault();
            const nome = inputNome ? inputNome.value.trim() : '';
            if (!nome) {
                if (inputNome) inputNome.focus();
                return;
            }

            const mensagemCodificada = encodeURIComponent(montarMensagemTexto());
            const url = `https://wa.me/${WHATSAPP_NUMERO}?text=${mensagemCodificada}`;
            window.open(url, '_blank', 'noopener,noreferrer');
        });
    }

    atualizarPreviaEContador();
});