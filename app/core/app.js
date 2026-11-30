/**
 * Weedverso Core Engine
 * Single Source of Truth for Weedverso PWA
 */
(function() {
  'use strict';

  // Mount HTML shell if needed
  const APP_SHELL_HTML = `<div id="userWelcomeModal" class="brotherModalBackdrop" style="display:none;">
  <div class="brotherNoticeCard">
    <div class="brotherIcon" id="userWelcomeIcon">🚀</div>
    <span class="brotherBadge" id="userWelcomeBadge">Bem-vindo</span>
    <h3 class="brotherTitle" id="userWelcomeTitle">Olá!</h3>
    <div class="brotherQuote" id="userWelcomeQuote">&ldquo;Seu espaço pessoal.&rdquo;</div>
    <button id="closeUserWelcomeModalBtn" type="button" class="btn brotherBtn">Pode entrar! 🚀</button>
  </div>
</div>

<canvas id="confettiCanvas" style="position:fixed;top:0;left:0;width:100%;height:100%;pointer-events:none;z-index:99999;display:none;"></canvas>
<div id="pullIndicator" class="pullIndicator" style="display:none;">↓ Puxe para sincronizar</div>

<main class="shell" id="loginGateShell">
  <div class="brand">
    <span class="logo">W</span>
    <h1>weedverso</h1>
  </div>
  <section class="card">
    <span class="eyebrow" style="font-size:.72rem;color:var(--mut);text-transform:uppercase;letter-spacing:1px">Acesso protegido</span>
    <h2 class="title" style="font:700 1.6rem var(--font-display);margin-top:6px">Entrar no painel</h2>
    <p class="desc" style="margin-top:6px;color:var(--mut);font-size:.85rem;line-height:1.4">Informe seu usuário e senha para acessar sua rotina, metas e finanças.</p>
    <form id="loginGateForm" class="form" style="display:grid;gap:12px;margin-top:16px">
      <div>
        <label for="gateUser" style="font-size:.72rem;color:var(--mut);text-transform:uppercase;letter-spacing:.8px">Usuário</label>
        <input id="gateUser" type="text" autocomplete="username" required autofocus placeholder="andre" style="margin-top:4px;" />
      </div>
      <div>
        <label for="gatePass" style="font-size:.72rem;color:var(--mut);text-transform:uppercase;letter-spacing:.8px">Senha</label>
        <input id="gatePass" type="password" autocomplete="current-password" required placeholder="••••••••" style="margin-top:4px;" />
      </div>
      <div style="display:flex;align-items:center;gap:8px;margin-top:2px;">
        <input type="checkbox" id="gateRemember" checked style="width:16px;height:16px;min-height:unset;accent-color:var(--p);cursor:pointer;" />
        <label for="gateRemember" style="font-size:.78rem;color:var(--txt);text-transform:none;cursor:pointer;">Lembrar login neste celular</label>
      </div>
      <button id="gateBtn" type="submit" class="btn" style="width:100%;min-height:42px;margin-top:6px;font-size:.9rem;">Entrar no weedverso</button>
      <p id="gateMsg" class="msg" style="display:none;margin-top:4px;color:#ff9daa;background:rgba(255,95,112,.1);border-color:rgba(255,95,112,.3);"></p>
    </form>
    <div style="display:grid;gap:6px;margin-top:16px">
      <div style="border:1px solid var(--ln);border-radius:10px;padding:8px 10px;background:rgba(255,255,255,.02);font-size:.76rem;color:var(--mut);line-height:1.35;">
        🔒 Perfil exclusivo e isolado do André. Seus lançamentos e rotinas ficam salvos com total privacidade.
      </div>
    </div>
  </section>
</main>

<main class="app" id="appMain" style="display:none;">
  <section class="card top">
    <div class="topMain">
      <div class="brandRow">
        <div class="brand">
          <span class="logo">W</span>
          <div class="brandText">
            <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
              <h1 id="appName">weedverso</h1>
              <span id="userProfileBadge" class="statusPill" style="color:var(--p);border-color:var(--ps);font-size:.65rem;font-weight:700;padding:2px 6px;">v10.7</span>
              <span id="userLevelBadge" class="disciplineBadge" style="display:none;" aria-hidden="true" title="Nível de Disciplina Diária">🌱 Nv. 1 · Aspirante</span>
            </div>
            <span class="brandSub"><span class="liveDot"></span>painel pessoal isolado</span>
          </div>
        </div>
        <div class="topActions">
          <button id="appRefreshBtn" class="iconBtn" type="button" title="Recarregar versão mais recente do aplicativo">🔄</button>
          <button id="saveCodeBtn" class="ghost" type="button" title="Sincronização com GitHub">☁️ Nuvem Git</button>
          <button id="privacyToggleBtn" class="iconBtn" type="button" title="Ocultar resultados">👁</button>
          <button id="logoutBtn" class="ghost" type="button" title="Sair do sistema">Sair</button>
          <button id="saveAllBtn" class="btn" type="button" style="display:none">Salvar</button>
          <button id="openShareLinkBtn" class="ghost" type="button" style="display:none">Abrir</button>
        </div>
      </div>
      <div class="saveMeta">
        <div class="statusRow">
          <span id="codeBackupStatus" class="statusPill codeMeta" data-tone="idle">☁️ Git Conectado</span>
          <span id="saveStatus" class="statusPill" style="opacity:.85">Pronto</span>
          <span id="saveStamp" class="saveStamp" style="display:none"></span>
          <span id="saveChannels" class="statusPill" style="display:none"></span>
        </div>
      </div>
    </div>
  </section>

  

  <section id="homePage" class="page">
  <section class="card hero">
    <div class="heroHead">
      <span class="mini">Painel financeiro</span>
      <span id="focusPill" class="focusPill ok">EM DIA</span>
    </div>
    <h2 id="heroTitle" class="heroTitle">Finanças sob controle</h2>
    <p id="heroDesc" class="heroDesc">Registre cada saída na hora para manter os saldos sempre certos.</p>
    <div class="heroKpi">
      <div class="heroBox"><span class="mini">Saldo em conta</span><strong id="heroBalance">R$ 0,00</strong></div>
      <div class="heroBox" id="heroInvestBox" style="cursor:pointer;" title="Toque para alternar formato (compacto/completo)">
        <span class="mini">Investido ⤢</span>
        <strong id="heroInvested" style="color:#00e5ff;">R$ 0</strong>
      </div>
      <div class="heroBox"><span class="mini">A receber</span><strong id="heroDebt">R$ 0,00</strong></div>
    </div>
    <div id="quickActions" class="quickRow">
      <button class="quick" type="button" data-quick="expense" style="border-color:rgba(255,95,112,.35);color:#ff9daa;">- Saída rápida</button>
      <button class="quick" type="button" data-quick="income" style="border-color:var(--ps);color:#00e5ff;">+ Entrada</button>
      <button class="quick" type="button" data-quick="card">+ Gasto cartão</button>
      <button class="quick" type="button" data-quick="debtor">+ Devedor</button>
    </div>
    <div id="achievementsRow" class="badgesRow" style="display:none;" aria-hidden="true"></div>
  </section>

  <section class="grid">
    <section class="card">
      <h2 class="title">Contas e saldos</h2>
      <p class="mut">Seus saldos principais. Cartão, dívidas e extrato ficam nas abas abaixo.</p>
      <div id="finGrid" class="fgrid"></div>
    </section>
  </section>

  <!-- Seção Saídas da Conta -->
  <section class="card" id="homeSummaryCard">
    <div class="line" style="align-items:flex-start;justify-content:space-between;gap:8px;">
      <div>
        <h2 class="title" style="margin-bottom:2px;">Saídas da Conta</h2>
        <p class="mut" style="font-size:.8rem;margin:0;">Fluxo e distribuição das saídas da conta corrente.</p>
      </div>
      <div class="segmented" id="accountFlowFilters">
        <button type="button" class="filterChip" data-period="7d">7 dias</button>
        <button type="button" class="filterChip active" data-period="month">Este Mês</button>
        <button type="button" class="filterChip" data-period="all">Tudo</button>
      </div>
    </div>
    <div id="accountFlowLegend"></div>
  </section>

  <section class="card" id="homeMissionsCard" style="display:none;" aria-hidden="true">
    <div class="line" style="align-items:center;">
      <div>
        <h2 class="title" style="margin-bottom:2px;">Missões de Hoje</h2>
        <p class="mut" id="homeMissionsSubtitle">Marque seus hábitos para avançar o streak e o nível diário.</p>
      </div>
      <button type="button" class="btn" id="homeAddHabitBtn" style="padding:7px 12px;font-size:.76rem;border-radius:11px;">+ Novo Hábito</button>
    </div>
    <div id="homeHabitList" class="list" style="margin-top:10px;"></div>
  </section>

  <section class="card">
    <h2 class="title">Resumo do dia</h2>
    <div class="sum" style="grid-template-columns:repeat(2,minmax(0,1fr));">
      <div class="box" style="display:none;" aria-hidden="true"><span class="mini">Rotina concluída</span><strong id="sPercent">0%</strong></div>
      <div class="box" style="display:none;" aria-hidden="true"><span class="mini">Hábitos cumpridos</span><strong id="sHabits">0 / 0</strong></div>
      <div class="box"><span class="mini">Total gasto hoje</span><strong id="sSpent">R$ 0,00</strong></div>
      <div class="box"><span class="mini">Fatura cartão</span><strong id="sCard">R$ 0,00</strong></div>
      <div class="box"><span class="mini">A receber</span><strong id="sDebt">R$ 0,00</strong></div>
      <div class="box" style="display:none;" aria-hidden="true"><span class="mini">Em objetivos</span><strong id="sGoals">R$ 0,00</strong></div>
      <div class="box"><span class="mini">Status</span><strong id="sStatus">Dia em construção</strong></div>
    </div>
    <p id="sMsg" class="mut">A constância pesa mais do que a intensidade. Continue.</p>
  </section>
  </section>

  <section id="routinePage" class="page hidden">
    <section class="card">
      <div class="line">
        <div>
          <h2 class="title">Rotina diária</h2>
          <p id="routineDateInfo" class="mut"></p>
        </div>
        <span class="chip">☑ Rotina</span>
      </div>
      <form id="habitForm" class="form">
        <input id="hName" type="text" placeholder="Novo hábito (ex: Estudar)" required />
        <div class="two">
          <input id="hGoal" type="text" placeholder="Meta (ex: 45 min)" />
          <input id="hDate" type="date" />
        </div>
        <button class="btn" type="submit">Adicionar hábito</button>
      </form>
      <article class="focusBox">
        <h3 class="subtitle">Modo Sprint Interativo</h3>
        <div class="actionLayout">
          <div class="actionFields">
            <div class="two">
              <select id="focusHabitSelect"></select>
              <input id="focusMinutesInput" type="number" min="1" max="180" value="25" />
            </div>
            <div class="line">
              <strong id="focusClock" class="focusClock">25:00</strong>
              <span id="focusStatus" class="focusStatus">Escolha um hábito e inicie uma sessão.</span>
            </div>
          </div>
          <div class="actionStack">
            <button id="focusStartBtn" class="btn" type="button">Iniciar</button>
            <button id="focusPauseBtn" class="ghost" type="button">Pausar</button>
            <button id="focusResetBtn" class="danger" type="button">Resetar</button>
            <button id="openZenBtn" class="ghost" type="button" title="Modo Zen Blackout em tela cheia">🔲 Modo Zen</button>
          </div>
        </div>
      </article>
      <div id="habitList" class="list"></div>
      <div id="motivation" class="msg">Você está construindo sua melhor versão.</div>
    </section>
  </section>

  <section id="creditPage" class="page hidden">
    <section class="card">
      <div class="line">
        <div>
          <h2 class="title">Cartão de Crédito</h2>
          <p class="mut">Controle de fatura, cobertura de saldo reservado e análise de gastos.</p>
        </div>
        <span class="chip">💳 Crédito</span>
      </div>
      <div class="stack">
        <article class="fcard">
          <div class="line" style="align-items:center;margin-bottom:10px">
            <div>
              <h3 class="subtitle" style="margin-bottom:0">Cartão Virtual</h3>
              <p id="ccMetaHint" class="mut" style="margin:2px 0 0 0;font-size:.8rem"></p>
            </div>
            <button id="ccEditBtn" type="button" class="iconBtn" title="Personalizar nome do cartão">✎</button>
          </div>

          <!-- Dock Anatômico de Dois Cartões (Exclusivo para o João) -->
          <div id="ccDualCardDock" class="ccDualCardDock" style="display:none;">
            <div class="ccDualSummaryBar">
              <div class="ccDualSumCol">
                <span>Fatura Total</span>
                <strong id="ccTotalUsedBoth">R$ 0,00</strong>
              </div>
              <div class="ccDualSumDivider"></div>
              <div class="ccDualSumCol">
                <span>Reserva Total</span>
                <strong id="ccTotalReservedBoth" style="color:var(--p);">R$ 0,00</strong>
              </div>
              <div class="ccDualSumDivider"></div>
              <div class="ccDualSumCol">
                <span>Falta Cobrir</span>
                <strong id="ccTotalUncoveredBoth">R$ 0,00</strong>
              </div>
            </div>
            <div class="ccDualSlotsGrid">
              <button type="button" id="ccSlot1Btn" class="ccSlotCard active" data-card-slot="1">
                <div class="ccSlotTop">
                  <span class="ccSlotBadge">💳 CARTÃO 01</span>
                  <span id="ccSlot1Dot" class="ccSlotDot"></span>
                </div>
                <strong id="ccSlot1Name" class="ccSlotName">AMEX</strong>
                <div id="ccSlot1Used" class="ccSlotUsed">R$ 0,00</div>
                <div class="ccSlotRes">🛡️ <span id="ccSlot1Reserved">R$ 0,00</span></div>
              </button>
              <button type="button" id="ccSlot2Btn" class="ccSlotCard" data-card-slot="2">
                <div class="ccSlotTop">
                  <span class="ccSlotBadge">💳 CARTÃO 02</span>
                  <span id="ccSlot2Dot" class="ccSlotDot"></span>
                </div>
                <strong id="ccSlot2Name" class="ccSlotName">INFINIT</strong>
                <div id="ccSlot2Used" class="ccSlotUsed">R$ 0,00</div>
                <div class="ccSlotRes">🛡️ <span id="ccSlot2Reserved">R$ 0,00</span></div>
              </button>
            </div>
            <div class="ccDualSwipeHint">⇆ Toque em um cartão acima ou deslize o cartão virtual para alternar</div>
          </div>

          <div id="ccMeta" class="two" hidden style="margin-bottom:10px">
            <input id="ccName" type="text" maxlength="30" placeholder="Nome do cartão (ex: Nubank Black)" />
          </div>
          <span id="ccMetaSummary" style="display:none"></span>

          <!-- Virtual Credit Card (Apple Wallet style) -->
          <div class="virtualCard" id="virtualCreditCard">
            <div class="virtualCardTop">
              <div class="virtualCardBrand">
                <span class="virtualCardChip"></span>
                <span class="virtualCardWifi">∿∿</span>
              </div>
              <span id="ccCardCoverageStatus" class="virtualCardStatus ok">🛡️ 100% Coberta</span>
            </div>
            <div class="virtualCardBody">
              <span class="mini" style="color:rgba(255,255,255,.6)">Fatura Atual</span>
              <div id="ccUsed" class="virtualCardNumber">R$ 0,00</div>
            </div>
            <div class="virtualCardBottom">
              <div>
                <span class="mini" style="color:rgba(255,255,255,.6)">Cartão</span>
                <strong id="ccCardName" style="color:#fff;display:block;font-size:.92rem">weedverso Black</strong>
              </div>
              <div style="text-align:right">
                <span class="mini" style="color:rgba(255,255,255,.6)">Saldo Reservado</span>
                <strong id="ccReserved" style="color:var(--p);display:block;font-size:.92rem">R$ 0,00</strong>
              </div>
            </div>
          </div>

          <!-- Cobertura da Fatura -->
          <div class="cardCoverageWrap">
            <div class="line" style="justify-content:space-between;align-items:center;font-size:.82rem;margin-bottom:6px">
              <span class="mut" style="display:flex;align-items:center;gap:5px">
                <span>🛡️</span> <strong>Cobertura da Fatura</strong>
              </span>
              <span class="mini">Falta cobrir: <strong id="ccUncovered" style="font-size:.9rem;color:var(--p)">R$ 0,00</strong></span>
            </div>
            <div class="track" style="height:8px;border-radius:6px;overflow:hidden;margin:0"><div id="ccBar" class="fill cc"></div></div>
          </div>

          <!-- Ações Rápidas de Reserva e Pagamento (Mantido para André e Júlia, oculto no João) -->
          <div id="ccQuickActionsSection" style="margin:4px 0 12px 0;">
            <span class="mini" style="display:block;margin-bottom:6px;font-weight:600">⚡ Ações Rápidas</span>
            <div class="quickChipsRow" id="ccQuickChips">
              <button type="button" class="quickActionChip highlight" data-cc-quick="coverAll">🛡️ Cobrir Fatura Total</button>
              <button type="button" class="quickActionChip" data-cc-quick="res50">+R$ 50 Reserva</button>
              <button type="button" class="quickActionChip" data-cc-quick="res100">+R$ 100 Reserva</button>
              <button type="button" class="quickActionChip" data-cc-quick="res200">+R$ 200 Reserva</button>
              <button type="button" class="quickActionChip danger" data-cc-quick="payAll">💳 Pagar Fatura Total</button>
            </div>
          </div>

          <!-- Lançamentos na Fatura -->
          <div class="cardSectionBox">
            <span class="cardSectionTitle">💳 Lançar na Fatura</span>
            <div class="actionLayout">
              <div class="actionFields">
                <input id="ccValue" type="number" step="0.01" inputmode="decimal" placeholder="Valor (R$)" />
                <input id="ccDesc" type="text" maxlength="42" placeholder="Descrição do gasto ou pagamento" />
              </div>
              <div class="actionStack creditActions">
                <button id="ccExpense" type="button" class="danger">Lançar gasto</button>
                <button id="ccPay" type="button" class="btn">Pagar fatura</button>
                <button id="ccClear" type="button" class="ghost">Zerar fatura</button>
              </div>
            </div>
          </div>

          <!-- Gestão de Reserva Manual (Remodelado para o João; Padrão intacto para André e Júlia) -->
          <div class="cardSectionBox" id="ccReserveBox">
            <span class="cardSectionTitle" id="ccReserveTitle">🛡️ Ajuste Manual da Reserva</span>
            <!-- Layout padrão para André e Júlia -->
            <div class="actionLayout" id="ccReserveStandardLayout">
              <div class="actionFields">
                <input id="ccReserveValue" type="number" step="0.01" inputmode="decimal" placeholder="Valor a transferir (R$)" />
              </div>
              <div class="actionStack reserveActions">
                <button id="ccReserveIn" type="button" class="btn">+ Guardar na Reserva</button>
                <button id="ccReserveOut" type="button" class="danger">- Retirar da Reserva</button>
              </div>
            </div>
            <!-- Layout remodelado exclusivo para o João -->
            <div id="ccReserveDefaultLayout" style="display:none;">
              <div style="display:flex;justify-content:space-between;align-items:center;background:rgba(255,255,255,.03);padding:10px 12px;border-radius:10px;border:1px solid rgba(255,255,255,.07);margin-bottom:12px;">
                <span class="mut" style="font-size:.85rem;">Saldo atual na reserva:</span>
                <strong id="ccReserveCurrentAmount" style="color:var(--p);font-size:1.05rem;">R$ 0,00</strong>
              </div>
              <!-- Box exclusivo para adicionar e remover saldo somente na reserva (como era antes) -->
              <div class="actionLayout" style="margin-bottom:12px;">
                <div class="actionFields">
                  <input id="ccDefaultReserveValue" type="number" step="0.01" inputmode="decimal" placeholder="Valor para a reserva (R$)" />
                </div>
                <div class="actionStack reserveActions">
                  <button id="ccDefaultReserveIn" type="button" class="btn">+ Guardar na Reserva</button>
                  <button id="ccDefaultReserveOut" type="button" class="danger">- Retirar da Reserva</button>
                </div>
              </div>
              <button id="ccTransferToContaBtn" type="button" class="btn" style="width:100%;padding:11px 14px;font-size:.88rem;font-weight:600;display:flex;align-items:center;justify-content:center;gap:8px;border-radius:10px;background:linear-gradient(135deg,rgba(0,194,255,.25),rgba(0,194,255,.1));border:1px solid rgba(0,194,255,.4);color:#ffffff;">
                🔄 Levar saldo para Conta Corrente e Zerar
              </button>
            </div>
          </div>

          <!-- Painel Anatômico de Dívidas e Cobranças no Cartão (Exclusivo para o João) -->
          <div class="cardSectionBox ccDebtsAnatomyBox" id="ccDebtsAnatomyBox" style="display:none;">
            <div class="ccDebtsHeader">
              <div class="ccDebtsTitleWrap">
                <span class="cardSectionTitle" style="margin:0;">🧾 Dívidas & Cobranças no Cartão</span>
                <span class="ccDebtsSub" id="ccDebtsMiniSummary">Sincronizado com a aba Dívidas</span>
              </div>
              <button type="button" class="ccDebtsAddBtn" id="ccDebtsQuickAddBtn">+ Nova</button>
            </div>

            <div class="ccDebtsSegmentBar" id="ccDebtsSegmentBar">
              <button type="button" class="ccDebtsSegBtn active" data-cc-debt-tab="myDebts" id="ccDebtsTabMy">
                <span>🧾 Minhas Parcelas</span>
                <strong id="ccDebtsMyBadge">R$ 0,00</strong>
              </button>
              <button type="button" class="ccDebtsSegBtn" data-cc-debt-tab="debtors" id="ccDebtsTabDebtors">
                <span>👥 Quem me Deve</span>
                <strong id="ccDebtsDebtorsBadge">R$ 0,00</strong>
              </button>
            </div>

            <div id="ccDebtsCompactList" class="ccDebtsCompactList"></div>
          </div>

          <!-- Análise de Gastos -->
          <div class="creditAnalytics">
            <div class="analyticsToolbar">
              <div class="creditAnalyticsInfo">
                <span class="mini">Leitura mensal</span>
                <p class="mut">Escolha o mês para analisar somente os gastos daquele período.</p>
                <div class="creditMonthMeta">
                  <button id="ccChartPrev" type="button" class="iconBtn" title="Mês anterior">‹</button>
                  <span id="ccChartMonthTag" class="tag month">Mês do gráfico</span>
                  <button id="ccChartNext" type="button" class="iconBtn" title="Próximo mês">›</button>
                  <button id="ccChartReset" type="button" class="ghost">Zerar mês</button>
                </div>
              </div>
              <label class="chartMonthField" for="ccChartMonth">
                <span class="mini">Mês do gráfico</span>
                <select id="ccChartMonth"></select>
              </label>
            </div>
            
            <div id="ccDescLegend" class="legendList"></div>
          </div>
        </article>
      </div>
    </section>
  </section>

    <!-- Página de Investimentos -->
  <section id="investPage" class="page hidden">
    <section class="card">
      <div class="line" style="align-items:flex-start;justify-content:space-between;gap:8px;">
        <div>
          <h2 class="title" style="margin-bottom:2px;">Investimentos</h2>
          <p class="mut" style="font-size:.82rem;margin:0;">Acompanhe seu patrimônio e evolução dos saldos investidos.</p>
        </div>
        <span class="chip" style="background:rgba(0,229,255,.12);color:#00e5ff;border:1px solid rgba(0,229,255,.25);">📈 Invest</span>
      </div>

      <!-- Card Destaque do Saldo -->
      <article class="fcard" style="margin-top:14px;background:radial-gradient(circle at 50% 0%,rgba(0,229,255,.08),transparent 70%),linear-gradient(180deg,rgba(16,24,30,.98),rgba(10,16,20,.98));border-color:rgba(0,229,255,.2);">
        <span class="mini" style="color:rgba(255,255,255,.6);text-transform:uppercase;letter-spacing:0.06em;font-weight:700;">Saldo Total Investido</span>
        <div id="investTotalDisplay" style="font-family:var(--font-display);font-size:2.4rem;font-weight:800;color:#00e5ff;margin:8px 0 16px 0;letter-spacing:-0.03em;">R$ 0,00</div>

        <!-- Ações Rápidas -->
        <div class="line" style="gap:8px;margin-bottom:12px;">
          <button type="button" class="btn" id="investOpenSetBtn" style="flex:1;background:rgba(0,229,255,.15);border-color:rgba(0,229,255,.3);color:#00e5ff;">✎ Definir Saldo</button>
          <button type="button" class="btn" id="investOpenAddBtn" style="flex:1;background:rgba(0,229,255,.15);border-color:rgba(0,229,255,.3);color:#00e5ff;">+ Aporte</button>
          <button type="button" class="btn" id="investOpenSubBtn" style="flex:1;background:rgba(255,95,112,.15);border-color:rgba(255,95,112,.3);color:#ff7d8d;">- Resgate</button>
        </div>

        <!-- Formulário Dinâmico de Atualização de Saldo -->
        <div id="investFormBox" style="display:none;background:rgba(0,0,0,.45);padding:14px;border-radius:14px;border:1px solid rgba(255,255,255,.1);margin-top:12px;">
          <div style="font-size:.88rem;font-weight:700;color:#fff;margin-bottom:8px;" id="investFormTitle">Definir Saldo Investido</div>
          <div style="display:flex;flex-direction:column;gap:10px;">
            <div style="display:flex;align-items:center;gap:8px;">
              <span id="investFormSign" style="font-size:1.4rem;font-weight:800;color:#00e5ff;">=</span>
              <input type="number" step="0.01" id="investFormValue" placeholder="Valor (ex: 21000)" style="font-size:1.15rem;font-weight:700;flex:1;" />
            </div>
            <div id="investFormPreview" style="font-size:.82rem;font-weight:700;color:var(--mut);padding:2px 4px;border-radius:6px;"></div>
            <input type="text" id="investFormNote" placeholder="Nota ou descrição (opcional, ex: Aporte CDB)" maxlength="40" />
            <div style="display:flex;gap:8px;">
              <button type="button" class="btn primary" id="investFormSaveBtn" style="flex:1;">Salvar</button>
              <button type="button" class="btn ghost" id="investFormCancelBtn">Cancelar</button>
            </div>
          </div>
        </div>
      </article>

      <!-- Histórico de Movimentações -->
      <div style="margin-top:20px;">
        <h3 class="subtitle" style="font-size:.95rem;margin-bottom:8px;">Movimentações & Ajustes</h3>
        <div id="investHistoryList" class="list"></div>
      </div>
    </section>
  </section>

  <section id="debtsPage" class="page hidden">
    <section class="card">
      <div class="line">
        <div>
          <h2 class="title">Dívidas e Cobranças</h2>
          <p class="mut">Acompanhe suas contas a pagar e cobranças a receber em um só lugar centralizado.</p>
        </div>
        <span class="chip">🧾 Dívidas</span>
      </div>

      <div class="segmentBar" id="debtsSegmentBar">
        <button type="button" class="segmentBtn active" data-debt-view="debtors">👥 Quem me Deve (Cobranças)</button>
        <button type="button" class="segmentBtn" data-debt-view="myDebts">🧾 Minhas Dívidas a Pagar</button>
      </div>

      <div id="debtsDebtorsView" class="stack">
        <article class="fcard dvTop">
          <div id="dvSummaryLine" class="dvSummaryLine"></div>
          <div id="dvProgress" class="dvProgress" hidden style="display:none;"></div>
          <div id="dvWeek" class="dvWeek" hidden style="display:none;"></div>
          <button type="button" id="dvOpenFormBtn" class="btn dvCta">+ Cobrar alguém</button>
        </article>
        <div id="debList" class="list debtBoard"></div>
      </div>

      <div id="debtsMyDebtsView" class="stack" style="display:none;">
        <article class="fcard dvTop">
          <div id="mdSummaryLine" class="dvSummaryLine"></div>
          <div id="mdProgress" class="dvProgress" hidden style="display:none;"></div>
          <div id="mdWeek" class="dvWeek" hidden style="display:none;"></div>
          <button type="button" id="mdOpenFormBtn" class="btn dvCta">+ Adicionar dívida</button>
        </article>
        <div id="myDebtList" class="list debtBoard"></div>
      </div>

    </section>
  </section>

  <section id="goalsPage" class="page hidden">
    <section class="card">
      <div class="line">
        <div>
          <h2 class="title">Objetivos</h2>
          <p class="mut">Área exclusiva para metas financeiras com progresso, faltante e evolução percentual.</p>
        </div>
        <span class="chip">🎯 Metas</span>
      </div>
      <div class="stack">
        <div class="goalSummaryGrid">
          <div class="box">
            <span class="mini">Total Guardado</span>
            <strong id="goalsTotalSavedBox" style="color:var(--p)">R$ 0,00</strong>
            <p class="mut">Soma acumulada em todos os seus objetivos.</p>
          </div>
          <div class="box">
            <span class="mini">Metas Ativas</span>
            <strong id="goalActiveCount">0</strong>
            <p class="mut">Objetivos em andamento.</p>
          </div>
          <div class="box">
            <span class="mini">Rendimento Estimado</span>
            <strong id="goalWeekYield">R$ 0,00</strong>
            <p class="mut">Cálculo semanal dos rendimentos.</p>
          </div>
        </div>

        <article class="fcard">
          <h3 class="subtitle">Criar novo objetivo</h3>
          <p class="mut">Defina um valor alvo para sua reserva, viagem, veículo ou patrimônio.</p>
          <form id="goalForm" class="form">
            <div class="two">
              <input id="goalName" type="text" maxlength="36" placeholder="Nome do objetivo (ex: ✈️ Viagem, 🛡️ Reserva)" required />
              <input id="goalTarget" type="number" step="0.01" inputmode="decimal" placeholder="Meta alvo (R$)" required />
            </div>
            <button class="btn" type="submit">+ Adicionar objetivo</button>
          </form>
          <div id="goalList" class="list" style="margin-top:8px;"></div>
        </article>
      </div>
    </section>
  </section>

  <section id="statementPage" class="page hidden">
    <section class="card" id="statementMainCard">
      <!-- Cabeçalho -->
      <div class="line" style="align-items:flex-start;justify-content:space-between;gap:8px;margin-bottom:12px;">
        <div>
          <h2 class="title" style="margin-bottom:2px;">Extrato</h2>
          <p class="mut" style="font-size:.82rem;margin:0;">Histórico unificado e controle por carteira.</p>
        </div>
        <button type="button" class="ghost" id="copyStatementBtn" style="padding:6px 12px;font-size:.76rem;border-radius:10px;" title="Copiar resumo">📋 Copiar</button>
      </div>

      <!-- Barra de Seleção de Carteiras (Pills Deslizáveis) -->
      <div class="statementWalletNav" id="statementWalletPills">
        <button type="button" class="walletPill active" data-wallet="all">🌐 Todas</button>
        <button type="button" class="walletPill" data-wallet="conta">🏦 Conta</button>
        <button type="button" class="walletPill" data-wallet="credit">💳 Cartão</button>
        <button type="button" class="walletPill" data-wallet="vale1">🛒 Alimentação</button>
        <button type="button" class="walletPill" data-wallet="vale2">🍽️ Refeição</button>
        <button type="button" class="walletPill" data-wallet="invest">📈 Invest</button>
      </div>

      <!-- Mini-Card Resumo Inteligente da Carteira Ativa -->
      <div id="statementWalletSummary" class="statementSummaryBox"></div>

      <!-- Barra de Busca Instantânea -->
      <div class="statementSearchBox" style="margin:10px 0 8px 0;">
        <span class="searchIcon">🔍</span>
        <input type="text" id="statementSearchInput" placeholder="Buscar por descrição, categoria ou valor..." autocomplete="off" />
        <button type="button" id="statementClearSearchBtn" class="clearSearchBtn" style="display:none;" title="Limpar busca">✕</button>
      </div>

      <!-- Timeline Unificada de Transações -->
      <div id="unifiedStatementFeed" class="statementFeedContainer"></div>
    </section>

    <!-- Bottom Sheet de Detalhes e Ações da Transação -->
    <div id="stmtDetailOverlay" class="sheetOverlay" aria-hidden="true" style="display:none;">
      <div class="sheetCard" role="dialog" aria-modal="true" style="max-width:440px;">
        <div class="sheetHandle"></div>
        <div class="line" style="align-items:center;justify-content:space-between;margin-bottom:14px;">
          <h3 class="sheetTitle" style="font-size:1.05rem;margin:0;">Detalhes do Lançamento</h3>
          <button type="button" id="closeStmtDetailBtn" class="sheetClose" aria-label="Fechar">✕</button>
        </div>
        <div id="stmtDetailContent"></div>
      </div>
    </div>
  </section>
</main>

<div id="toastContainer" class="toastContainer"></div>

<!-- Modal Bottom Sheet: Lançamento Rápido -->
<div id="quickAddOverlay" class="sheetOverlay" aria-hidden="true">
  <div class="sheetCard" role="dialog" aria-modal="true" aria-labelledby="quickAddTitle">
    <div class="sheetHandle"></div>
    <div class="sheetHeader">
      <h3 id="quickAddTitle" class="sheetTitle">Lançamento Rápido</h3>
      <button type="button" id="closeQuickAddBtn" class="sheetClose" aria-label="Fechar">✕</button>
    </div>

    <div class="sheetTabs" id="quickAddTabs">
      <button type="button" class="sheetTab active" data-tab="out">💸 Saída</button>
      <button type="button" class="sheetTab" data-tab="in">💰 Entrada</button>
      <button type="button" class="sheetTab" data-tab="card">💳 Cartão</button>
    </div>

    <form id="quickAddForm" class="sheetForm">
      <div class="sheetAmountWrap">
        <span class="sheetCurrency">R$</span>
        <input id="quickAddValue" type="text" inputmode="decimal" placeholder="0,00" class="sheetAmountInput" autocomplete="off" required />
      </div>
      <div id="quickCalcPreview" class="calcPreview" style="display:none;"></div>

      <div id="quickAddAccountField" class="sheetField">
        <label class="mini">Conta de movimentação</label>
        <div class="sheetPills" id="quickAddAccountPills">
          <button type="button" class="sheetPill active" data-acc="conta">Conta Corrente</button>
          <button type="button" class="sheetPill" data-acc="vale1">VA Mercado</button>
          <button type="button" class="sheetPill" data-acc="vale2">VA Refeição</button>
        </div>
      </div>

      <div id="quickAddCardField" class="sheetField" style="display:none;">
        <label class="mini">Em qual cartão lançar?</label>
        <div class="sheetPills" id="quickAddCardPills">
          <button type="button" class="sheetPill active" data-card-slot="1" id="quickCardSlot1Pill">💳 AMEX</button>
          <button type="button" class="sheetPill" data-card-slot="2" id="quickCardSlot2Pill">💳 INFINIT</button>
        </div>
      </div>

      <div class="sheetField">
        <label class="mini">Descrição / Categoria</label>
        <input id="quickAddNote" type="text" placeholder="Ex: Almoço, Mercado, Uber..." maxlength="42" class="sheetInput" autocomplete="off" />
      </div>

      <div class="sheetTagChips" id="quickCategoryChips">
        <button type="button" class="tagChip" data-tag="Almoço">🍽️ Almoço</button>
        <button type="button" class="tagChip" data-tag="Mercado">🛒 Mercado</button>
        <button type="button" class="tagChip" data-tag="Uber / Transporte">🚗 Uber</button>
        <button type="button" class="tagChip" data-tag="Lazer">🎉 Lazer</button>
        <button type="button" class="tagChip" data-tag="Farmácia">💊 Farmácia</button>
        <button type="button" class="tagChip" data-tag="Contas">📄 Contas</button>
      </div>

      <button type="submit" id="quickAddSubmitBtn" class="btn sheetSubmitBtn">Confirmar Lançamento</button>
    </form>
  </div>
</div>
<div id="dvFormOverlay" class="sheetOverlay" aria-hidden="true">
  <div class="sheetCard" role="dialog" aria-modal="true" aria-labelledby="dvFormTitle">
    <div class="sheetHandle"></div>
    <div class="sheetHeader">
      <h3 id="dvFormTitle" class="sheetTitle">Cobrar alguém</h3>
      <button type="button" class="sheetClose" data-dv-close aria-label="Fechar">✕</button>
    </div>
    <form id="debForm" class="sheetForm dvForm" autocomplete="off">
      <div class="sheetPills dvReasonPills" id="dvReasonPills">
        <button type="button" class="sheetPill active" data-reason="card">💳 Passei no cartão</button>
        <button type="button" class="sheetPill" data-reason="loan">💵 Emprestei</button>
        <button type="button" class="sheetPill" data-reason="split">🍕 Racha</button>
        <button type="button" class="sheetPill" data-reason="other">📦 Outro</button>
      </div>
      <input id="debName" type="text" maxlength="30" list="dvNameList" placeholder="Nome" class="sheetInput" required />
      <datalist id="dvNameList"></datalist>
      <div id="dvNameHint" class="dvHint" hidden></div>
      <div class="dvFormRow">
        <div class="sheetAmountWrap">
          <span class="sheetCurrency">R$</span>
          <input id="debAmount" type="text" inputmode="decimal" placeholder="0,00" class="sheetAmountInput" required />
        </div>
        <div class="dvInstWrap" style="position:relative;display:flex;align-items:center;">
          <input id="debInstallments" type="number" min="1" max="999" step="1" inputmode="numeric" placeholder="1" value="1" class="sheetInput dvInstInput" aria-label="Número de parcelas (1 a 999)" style="padding-right:24px;text-align:center;font-weight:700;min-height:46px;" />
          <span style="position:absolute;right:8px;font-size:0.84rem;font-weight:700;color:var(--mut);pointer-events:none;">x</span>
        </div>
      </div>
      <div id="debInstallmentPreview" class="mut dvPreview">1x à vista</div>
      <div class="sheetTagChips" id="debInstPresets" style="margin-top:2px;">
        <span class="mut" style="font-size:.72rem;margin-right:2px;align-self:center;">Atalhos:</span>
        <button type="button" class="sheetTagChip active" data-inst="1">1x</button>
        <button type="button" class="sheetTagChip" data-inst="2">2x</button>
        <button type="button" class="sheetTagChip" data-inst="3">3x</button>
        <button type="button" class="sheetTagChip" data-inst="6">6x</button>
        <button type="button" class="sheetTagChip" data-inst="10">10x</button>
        <button type="button" class="sheetTagChip" data-inst="12">12x</button>
        <button type="button" class="sheetTagChip" data-inst="24">24x</button>
        <button type="button" class="sheetTagChip" data-inst="36">36x</button>
        <button type="button" class="sheetTagChip" data-inst="48">48x</button>
        <button type="button" class="sheetTagChip" data-inst="60">60x</button>
        <button type="button" class="sheetTagChip" data-inst="120">120x</button>
      </div>
      <details class="dvMoreOpts">
        <summary>Mais opções</summary>
        <div class="dvMoreBody">
          <label class="mini" for="debPayDate">1º vencimento</label>
          <input id="debPayDate" type="date" class="sheetInput" />
          <input id="debNote" type="text" maxlength="50" placeholder="Observação" class="sheetInput" />
          <input id="debPhone" type="tel" inputmode="tel" maxlength="20" placeholder="WhatsApp com DDD (opcional)" class="sheetInput" />
        </div>
      </details>
      <button class="btn sheetSubmitBtn" type="submit">Adicionar cobrança</button>
    </form>
  </div>
</div>
<div id="dvSheetOverlay" class="sheetOverlay" aria-hidden="true">
  <div class="sheetCard" role="dialog" aria-modal="true" aria-labelledby="dvSheetTitle">
    <div class="sheetHandle"></div>
    <div class="sheetHeader">
      <h3 id="dvSheetTitle" class="sheetTitle"></h3>
      <button type="button" class="sheetClose" data-dv-close aria-label="Fechar">✕</button>
    </div>
    <div id="dvSheetBody" class="dvSheetBody"></div>
  </div>
</div>
<div id="mdFormOverlay" class="sheetOverlay" aria-hidden="true">
  <div class="sheetCard" role="dialog" aria-modal="true" aria-labelledby="mdFormTitle">
    <div class="sheetHandle"></div>
    <div class="sheetHeader">
      <h3 id="mdFormTitle" class="sheetTitle">Adicionar Dívida</h3>
      <button type="button" class="sheetClose" data-md-close aria-label="Fechar">✕</button>
    </div>
    <form id="mdForm" class="sheetForm dvForm" autocomplete="off">
      <div class="sheetPills dvReasonPills" id="mdReasonPills">
        <button type="button" class="sheetPill active" data-reason="house">🏠 Contas da Casa</button>
        <button type="button" class="sheetPill" data-reason="loan">🏦 Empréstimo</button>
        <button type="button" class="sheetPill" data-reason="card">💳 Fatura / Cartão</button>
        <button type="button" class="sheetPill" data-reason="service">📱 Serviços</button>
        <button type="button" class="sheetPill" data-reason="other">📦 Outro</button>
      </div>
      <input id="mdName" type="text" maxlength="30" list="mdNameList" placeholder="Para quem ou qual conta (ex: Aluguel, Luz...)" class="sheetInput" required />
      <datalist id="mdNameList"></datalist>
      <div id="mdNameSuggestions" class="sheetTagChips"></div>
      <div id="mdNameHint" class="dvHint" hidden style="display:none;"></div>
      <div class="dvFormRow">
        <div class="sheetAmountWrap">
          <span class="sheetCurrency">R$</span>
          <input id="mdAmount" type="text" inputmode="decimal" placeholder="0,00" class="sheetAmountInput" required />
        </div>
        <div class="dvInstWrap" style="position:relative;display:flex;align-items:center;">
          <input id="mdInstallments" type="number" min="1" max="999" step="1" inputmode="numeric" placeholder="1" value="1" class="sheetInput dvInstInput" aria-label="Número de parcelas (1 a 999)" style="padding-right:24px;text-align:center;font-weight:700;min-height:46px;" />
          <span style="position:absolute;right:8px;font-size:0.84rem;font-weight:700;color:var(--mut);pointer-events:none;">x</span>
        </div>
      </div>
      <div id="mdInstallmentPreview" class="mut dvPreview">1x à vista</div>
      <div class="sheetTagChips" id="mdInstPresets" style="margin-top:2px;">
        <span class="mut" style="font-size:.72rem;margin-right:2px;align-self:center;">Atalhos:</span>
        <button type="button" class="sheetTagChip active" data-inst="1">1x</button>
        <button type="button" class="sheetTagChip" data-inst="2">2x</button>
        <button type="button" class="sheetTagChip" data-inst="3">3x</button>
        <button type="button" class="sheetTagChip" data-inst="6">6x</button>
        <button type="button" class="sheetTagChip" data-inst="10">10x</button>
        <button type="button" class="sheetTagChip" data-inst="12">12x</button>
        <button type="button" class="sheetTagChip" data-inst="24">24x</button>
        <button type="button" class="sheetTagChip" data-inst="36">36x</button>
        <button type="button" class="sheetTagChip" data-inst="48">48x</button>
        <button type="button" class="sheetTagChip" data-inst="60">60x</button>
        <button type="button" class="sheetTagChip" data-inst="120">120x</button>
      </div>
      <details class="dvMoreOpts">
        <summary>Mais opções (vencimento, observação)</summary>
        <div class="dvMoreBody">
          <label class="mini" for="mdPayDate">Data de vencimento</label>
          <input id="mdPayDate" type="date" class="sheetInput" />
          <input id="mdNote" type="text" maxlength="50" placeholder="Observação (opcional)" class="sheetInput" />
        </div>
      </details>
      <button class="btn sheetSubmitBtn" type="submit">Adicionar dívida</button>
    </form>
  </div>
</div>
<div id="mdSheetOverlay" class="sheetOverlay" aria-hidden="true">
  <div class="sheetCard" role="dialog" aria-modal="true" aria-labelledby="mdSheetTitle">
    <div class="sheetHandle"></div>
    <div class="sheetHeader">
      <h3 id="mdSheetTitle" class="sheetTitle"></h3>
      <button type="button" class="sheetClose" data-md-close aria-label="Fechar">✕</button>
    </div>
    <div id="mdSheetBody" class="dvSheetBody"></div>
  </div>
</div>
<div id="dvUndoBar" class="dvUndoBar" hidden style="display:none;">
  <span id="dvUndoText"></span>
  <button type="button" id="dvUndoBtn">Desfazer</button>
</div>
<nav class="dock" aria-label="Navegação principal">
  <button type="button" class="navBtn active" data-page="home" onclick="showPage('home')"><span class="navIcon">⌂</span><span>Início</span></button>
  <button type="button" class="navBtn" data-page="credit" onclick="showPage('credit')"><span class="navIcon">💳</span><span>Cartão</span></button>
  <button type="button" class="navBtn" data-page="invest" onclick="showPage('invest')"><span class="navIcon">📈</span><span>Invest</span></button>
  <button type="button" class="navBtn" data-page="debts" onclick="showPage('debts')"><span class="navIcon">🧾</span><span>Dívidas</span></button>
  <button type="button" class="navBtn" data-page="goals" onclick="showPage('goals')" style="display:none;" aria-hidden="true"><span class="navIcon">🎯</span><span>Objetivos</span></button>
  <button type="button" class="navBtn" data-page="statement" onclick="showPage('statement')"><span class="navIcon">▤</span><span>Extrato</span></button>
</nav>

<button type="button" class="fabQuickAdd" id="fabQuickAddBtn" title="Lançamento Rápido">+</button>

<!-- Modal Zen Blackout para Foco / Pomodoro -->
<div id="zenFocusOverlay" class="zenOverlay" aria-hidden="true" style="display:none;">
  <button type="button" id="closeZenBtn" class="zenCloseBtn" title="Sair do Modo Zen">✕ Sair</button>
  <div class="zenRingContainer">
    <div class="zenRingTrack"></div>
    <div class="zenRingProgress" id="zenRingProgress"></div>
    <div class="zenContent">
      <div class="zenHabitTitle" id="zenHabitTitle">Foco Total</div>
      <div class="zenTimerDisplay" id="zenTimerDisplay">25:00</div>
      <div class="zenStatusLabel" id="zenStatusLabel">Pronto para focar</div>
    </div>
  </div>
  <div class="zenActions">
    <button type="button" id="zenPauseBtn" class="btn" style="background:rgba(255,255,255,.15);min-width:110px;">Iniciar</button>
    <button type="button" id="zenFinishBtn" class="btn" style="background:var(--ok);color:#021509;min-width:110px;">Concluir</button>
  </div>
</div>`;
  
  function mountShell() {
    const root = document.getElementById('weedverso-root');
    if (root) {
      root.innerHTML = APP_SHELL_HTML;
    } else if (!document.getElementById('appMain')) {
      document.body.innerHTML = APP_SHELL_HTML;
    }
    // Apply dynamic subtitle if present
    const subEl = document.querySelector('.brandSub');
    if (subEl && window.WEEDVERSO_CONFIG && window.WEEDVERSO_CONFIG.brandSubtitle) {
      subEl.innerHTML = '<span class="liveDot"></span>' + window.WEEDVERSO_CONFIG.brandSubtitle;
    }
    const badgeEl = document.getElementById('userProfileBadge');
    if (badgeEl && window.WEEDVERSO_CONFIG) {
      const uName = window.WEEDVERSO_CONFIG.userName;
      if (uName && uName !== 'João') {
        badgeEl.textContent = uName.toLowerCase();
      } else {
        badgeEl.textContent = 'v10.7';
      }
    }
  }

  // Execute mount immediately
  mountShell();


// Captura automatica de Token de Nuvem via link de convite/configuracao
const CFG = window.WEEDVERSO_CONFIG || {};
const KEY = CFG.storageKey || 'rotina_prime_v2';
const PRIVACY_KEY = CFG.privacyKey || `${KEY}:privacy`;
const XP_H = 40;
const AUTH_KEY = CFG.authKey || (CFG.validUserHash ? `${KEY}_auth_token` : null);
const VALID_USER_HASH = CFG.validUserHash || null;
const VALID_PASS_HASH = CFG.validPassHash || null;
const DEFAULT_GIST_ID = CFG.defaultGistId || '20470ade1d831a08ca6f87955658d8a2';
const GIST_KEY = CFG.gistKey || `${KEY}_gh_sync_gist_id`;
const TOKEN_KEY = CFG.tokenKey || `${KEY}_gh_sync_token`;
const DEBTS_VIEW_KEY = CFG.debtsViewKey || `${KEY}_debts_view`;
const USER_NAME = CFG.userName || '';
const BRAND_SUBTITLE = CFG.brandSubtitle || 'painel pessoal';
const WELCOME_MODAL_CFG = CFG.welcomeModal || null;
const SW_PATH = CFG.swPath || 'sw.js?v=53';

try{
  var rawParams = window.location.hash || window.location.search || '';
  var tokenMatch = rawParams.match(/[#?&]token=([a-zA-Z0-9_\-]+)/);
  if(tokenMatch && tokenMatch[1]){
    localStorage.setItem(TOKEN_KEY, tokenMatch[1]);
    if(!localStorage.getItem(GIST_KEY) && DEFAULT_GIST_ID){
      localStorage.setItem(GIST_KEY, DEFAULT_GIST_ID);
    }
  }
}catch(e){}

// Higienizacao de URL: mantem a URL limpa
try{
  if(window.location.search || (window.location.hash && window.location.hash.includes('token='))){
    var cleanUrl=window.location.origin+window.location.pathname;
    window.history.replaceState(null,'',cleanUrl);
  }
}catch(e){}


const MONTH_SHORT_LABELS=['Jan','Fev','Mar','Abr','Mai','Jun','Jul','Ago','Set','Out','Nov','Dez'];
const IS_REMOTE_APP=Boolean(window.location && /^https?:$/i.test(window.location.protocol));
const DESKTOP_BACKUP_SUPPORTED=!IS_REMOTE_APP||/Windows/i.test(String(navigator.userAgent||''));
const API_BASE=(function(){
  if(window.WEEDVERSO_API_BASE) return window.WEEDVERSO_API_BASE;
  if(IS_REMOTE_APP) return '';
  return 'http://127.0.0.1:8765';
})();
const STORAGE=(function(){
  try{
    return window.localStorage;
  }catch(err){
    try{ return window.sessionStorage; }catch(e){ return null; }
  }
})();
const IS_DEFAULT_USER = (CFG.userId === 'default' || !CFG.userId);
const GIST_STATE_FILE = IS_DEFAULT_USER ? 'weedverso_state_v2.json' : 'weedverso_state.json';

const JOAO_RECOVERED_STATE = {"appName":"weedverso","userName":"João","xp":40,"streak":0,"routineDone":false,"lastDate":"2026-11-29","habits":[{"id":"qfp42sybsajcf","name":"Academia","goal":"","done":false,"date":"2026-09-11","lastDoneAt":"2026-09-12T02:46:51.164Z","skillTag":"treinar"}],"balances":{"conta":{"label":"Saldo em Conta","amount":1260.95},"vale1":{"label":"Alelo Alimentação","amount":1404.2},"vale2":{"label":"Alelo Refeição","amount":923.08}},"tx":[{"id":"flf7x63wo87tf","account":"conta","type":"out","value":110.95,"note":"Vivo","category":"Vivo","categoryKey":"vivo","at":"2026-11-30T02:50:53.715Z"},{"id":"ih158mhrnvn0z","account":"conta","type":"in","value":1200,"note":"Recebido de Pai","category":"Recebimento","categoryKey":"recebimento","debtorId":"lndsa4olx1r0s","at":"2026-11-30T02:41:06.898Z"},{"id":"gf7jz8xpnvh95","account":"conta","type":"in","value":171.9,"note":"Recebido de Lucas","category":"Recebimento","categoryKey":"recebimento","debtorId":"qeecs00xgfcen","at":"2026-11-30T02:40:59.417Z"},{"id":"pz2omqy6gnk0a","account":"vale2","type":"in","value":919.52,"note":"Recebimento","category":"Recebimento","categoryKey":"recebimento","at":"2026-11-27T04:07:47.722Z","prev":0,"debtorId":"","myDebtId":"","myDebtInstallment":0},{"id":"9ln4a7kpgmsvd","account":"vale1","type":"in","value":895.17,"note":"Recebimento","category":"Recebimento","categoryKey":"recebimento","at":"2026-11-27T04:07:12.553Z","prev":0,"debtorId":"","myDebtId":"","myDebtInstallment":0},{"id":"2l3teg8zglkof","account":"conta","type":"out","value":377.08,"note":"","category":"Sem Categoria","categoryKey":"sem categoria","at":"2026-11-27T04:06:15.279Z","prev":0,"debtorId":"","myDebtId":"","myDebtInstallment":0},{"id":"gcw4hm2upslfs","account":"vale1","type":"out","value":232.45,"note":"","category":"Sem Categoria","categoryKey":"sem categoria","at":"2026-11-24T13:12:34.696Z","prev":0,"debtorId":"","myDebtId":"","myDebtInstallment":0},{"id":"nl6zqzqqppoke","account":"conta","type":"out","value":13,"note":"Mãe","category":"Mae","categoryKey":"mae","at":"2026-11-24T13:10:18.782Z","prev":0,"debtorId":"","myDebtId":"","myDebtInstallment":0},{"id":"9y8kpg56pplgs","account":"conta","type":"out","value":20,"note":"Mãe","category":"Mae","categoryKey":"mae","at":"2026-11-24T13:10:14.764Z","prev":0,"debtorId":"","myDebtId":"","myDebtInstallment":0},{"id":"mlkyfqnjpph3x","account":"conta","type":"out","value":15.8,"note":"Cerveja","category":"Cerveja","categoryKey":"cerveja","at":"2026-11-24T13:10:09.117Z","prev":0,"debtorId":"","myDebtId":"","myDebtInstallment":0},{"id":"awtg03dvppc3q","account":"conta","type":"out","value":52,"note":"Bruna","category":"Bruna","categoryKey":"bruna","at":"2026-11-24T13:10:02.630Z","prev":0,"debtorId":"","myDebtId":"","myDebtInstallment":0},{"id":"8y6qiiaopp77r","account":"conta","type":"out","value":130,"note":"Chá","category":"Cha","categoryKey":"cha","at":"2026-11-24T13:09:56.295Z","prev":0,"debtorId":"","myDebtId":"","myDebtInstallment":0},{"id":"6whv3369pp47s","account":"conta","type":"out","value":25,"note":"Chá","category":"Cha","categoryKey":"cha","at":"2026-11-24T13:09:52.408Z","prev":0,"debtorId":"","myDebtId":"","myDebtInstallment":0},{"id":"e1va5hospp0m9","account":"conta","type":"out","value":64,"note":"Presente Júlia","category":"Presente Julia","categoryKey":"presente julia","at":"2026-11-24T13:09:47.745Z","prev":0,"debtorId":"","myDebtId":"","myDebtInstallment":0},{"id":"q5jbkrrtpovcd","account":"conta","type":"out","value":32,"note":"Almoço","category":"Almoco","categoryKey":"almoco","at":"2026-11-24T13:09:40.909Z","prev":0,"debtorId":"","myDebtId":"","myDebtInstallment":0},{"id":"zh2rwk3xqjxw7","account":"conta","type":"out","value":155,"note":"Chá","category":"Cha","categoryKey":"cha","at":"2026-11-18T23:11:41.143Z","prev":0,"debtorId":"","myDebtId":"","myDebtInstallment":0},{"id":"l7qjo4m2ewfwh","account":"vale1","type":"out","value":7.9,"note":"Cafe","category":"Cafe","categoryKey":"cafe","at":"2026-11-18T00:57:42.785Z","prev":0,"debtorId":"","myDebtId":"","myDebtInstallment":0},{"id":"eql25g40ewadt","account":"vale1","type":"out","value":17.96,"note":"Cocas","category":"Cocas","categoryKey":"cocas","at":"2026-11-18T00:57:35.633Z","prev":0,"debtorId":"","myDebtId":"","myDebtInstallment":0},{"id":"qackirnxevck1","account":"conta","type":"out","value":32,"note":"Almoço","category":"Almoco","categoryKey":"almoco","at":"2026-11-18T00:56:51.793Z","prev":0,"debtorId":"","myDebtId":"","myDebtInstallment":0},{"id":"d10p6e9rev90p","account":"conta","type":"out","value":64,"note":"Presente Júlia","category":"Presente Julia","categoryKey":"presente julia","at":"2026-11-18T00:56:47.209Z","prev":0,"debtorId":"","myDebtId":"","myDebtInstallment":0},{"id":"fnjn3zjguyn5z","account":"conta","type":"out","value":32,"note":"Almoço","category":"Almoco","categoryKey":"almoco","at":"2026-11-17T15:39:33.191Z","prev":0,"debtorId":"","myDebtId":"","myDebtInstallment":0},{"id":"piclopifozfhn","account":"vale1","type":"out","value":15.8,"note":"Café da tarde","category":"Cafe da Tarde","categoryKey":"cafe da tarde","at":"2026-11-17T12:52:12.203Z","prev":0,"debtorId":"","myDebtId":"","myDebtInstallment":0},{"id":"gbryp4beoz60d","account":"vale1","type":"out","value":7.67,"note":"Café","category":"Cafe","categoryKey":"cafe","at":"2026-11-17T12:51:59.917Z","prev":0,"debtorId":"","myDebtId":"","myDebtInstallment":0},{"id":"ybhpp0skoyxua","account":"vale1","type":"out","value":22.3,"note":"Café da tarde","category":"Cafe da Tarde","categoryKey":"cafe da tarde","at":"2026-11-17T12:51:49.330Z","prev":0,"debtorId":"","myDebtId":"","myDebtInstallment":0},{"id":"72lispbboypsg","account":"vale1","type":"out","value":7.67,"note":"Café","category":"Cafe","categoryKey":"cafe","at":"2026-11-17T12:51:38.896Z","prev":0,"debtorId":"","myDebtId":"","myDebtInstallment":0},{"id":"73cgbfujnntdy","account":"conta","type":"out","value":0.1,"note":"Uber Bruna","category":"Uber Bruna","categoryKey":"uber bruna","at":"2026-11-16T02:39:38.374Z","prev":0,"debtorId":"","myDebtId":"","myDebtInstallment":0},{"id":"jz2cxnf9nnj07","account":"conta","type":"out","value":8.95,"note":"Uber Bruna","category":"Uber Bruna","categoryKey":"uber bruna","at":"2026-11-16T02:39:24.919Z","prev":0,"debtorId":"","myDebtId":"","myDebtInstallment":0},{"id":"klwif1rbnn3uc","account":"conta","type":"out","value":24,"note":"Janta","category":"Janta","categoryKey":"janta","at":"2026-11-16T02:39:05.268Z","prev":0,"debtorId":"","myDebtId":"","myDebtInstallment":0},{"id":"1971v73inn0oh","account":"conta","type":"out","value":40,"note":"Julia","category":"Julia","categoryKey":"julia","at":"2026-11-16T02:39:01.169Z","prev":0,"debtorId":"","myDebtId":"","myDebtInstallment":0},{"id":"jlc995qawccpw","account":"vale1","type":"out","value":42,"note":"Padaria","category":"Padaria","categoryKey":"padaria","at":"2026-11-14T21:07:07.748Z","prev":0,"debtorId":"","myDebtId":"","myDebtInstallment":0},{"id":"2m4bet93odplp","account":"vale1","type":"out","value":94.23,"note":"Julia","category":"Julia","categoryKey":"julia","at":"2026-11-14T17:24:14.173Z","prev":0,"debtorId":"","myDebtId":"","myDebtInstallment":0},{"id":"a0papjx2odepz","account":"vale1","type":"out","value":56,"note":"Epa","category":"Epa","categoryKey":"epa","at":"2026-11-14T17:24:00.071Z","prev":0,"debtorId":"","myDebtId":"","myDebtInstallment":0},{"id":"qauvcubfoc9zy","account":"conta","type":"out","value":18,"note":"Chá","category":"Cha","categoryKey":"cha","at":"2026-11-14T17:23:07.294Z","prev":0,"debtorId":"","myDebtId":"","myDebtInstallment":0},{"id":"419i9cndpa4t8","account":"conta","type":"out","value":9.98,"note":"","category":"Sem Categoria","categoryKey":"sem categoria","at":"2026-11-14T01:01:40.700Z","prev":0,"debtorId":"","myDebtId":"","myDebtInstallment":0},{"id":"78bh91tvn65wh","account":"vale2","type":"out","value":380,"note":"4 anos","category":"4 Anos","categoryKey":"4 anos","at":"2026-11-14T00:02:36.257Z","prev":0,"debtorId":"","myDebtId":"","myDebtInstallment":0},{"id":"ez9tqb23jlr7j","account":"conta","type":"out","value":12.99,"note":"Bruna","category":"Bruna","categoryKey":"bruna","at":"2026-11-13T22:22:45.247Z","prev":0,"debtorId":"","myDebtId":"","myDebtInstallment":0},{"id":"k3eca69fi8fs6","account":"vale1","type":"out","value":3.48,"note":"Café","category":"Cafe","categoryKey":"cafe","at":"2026-11-13T21:44:24.294Z","prev":0,"debtorId":"","myDebtId":"","myDebtInstallment":0},{"id":"ez4h60nai7uyc","account":"vale1","type":"out","value":4.68,"note":"Café","category":"Cafe","categoryKey":"cafe","at":"2026-11-13T21:43:57.300Z","prev":0,"debtorId":"","myDebtId":"","myDebtInstallment":0},{"id":"dtqzuceji7o0x","account":"vale1","type":"out","value":7.67,"note":"Cafe","category":"Cafe","categoryKey":"cafe","at":"2026-11-13T21:43:48.321Z","prev":0,"debtorId":"","myDebtId":"","myDebtInstallment":0},{"id":"dmfr3mm813ucr","account":"conta","type":"in","value":257.9,"note":"Recebido de Dilson","category":"Recebimento","categoryKey":"recebimento","debtorId":"v0hsuq9sc850y","at":"2026-11-13T13:44:56.427Z","prev":0,"myDebtId":"","myDebtInstallment":0},{"id":"851gpu2l13ohi","account":"conta","type":"in","value":107.2,"note":"Recebido de Dilson","category":"Recebimento","categoryKey":"recebimento","debtorId":"k6qoaw1ecb7qg","at":"2026-11-13T13:44:48.822Z","prev":0,"myDebtId":"","myDebtInstallment":0},{"id":"eh3bwp7hexh99","account":"conta","type":"out","value":150,"note":"Chá","category":"Cha","categoryKey":"cha","at":"2026-11-13T03:24:07.965Z","prev":0,"debtorId":"","myDebtId":"","myDebtInstallment":0},{"id":"yaytrfgywxk1i","account":"conta","type":"out","value":24,"note":"Janta","category":"Janta","categoryKey":"janta","at":"2026-11-12T02:12:32.310Z","prev":0,"debtorId":"","myDebtId":"","myDebtInstallment":0},{"id":"ncf2b0slwtuku","account":"vale2","type":"out","value":32,"note":"","category":"Sem Categoria","categoryKey":"sem categoria","at":"2026-11-12T02:09:39.342Z","prev":0,"debtorId":"","myDebtId":"","myDebtInstallment":0},{"id":"zr3l7o39wtht6","account":"vale1","type":"out","value":42.92,"note":"Epa","category":"Epa","categoryKey":"epa","at":"2026-11-12T02:09:22.794Z","prev":0,"debtorId":"","myDebtId":"","myDebtInstallment":0},{"id":"ic8nh4k9bqxhq","account":"vale2","type":"out","value":44,"note":"Janta","category":"Janta","categoryKey":"janta","at":"2026-11-10T23:31:45.038Z","prev":0,"debtorId":"","myDebtId":"","myDebtInstallment":0},{"id":"xj8dx83jbqsxt","account":"vale2","type":"out","value":64,"note":"Almoço","category":"Almoco","categoryKey":"almoco","at":"2026-11-10T23:31:39.137Z","prev":0,"debtorId":"","myDebtId":"","myDebtInstallment":0},{"id":"toy8i63f1j1od","account":"conta","type":"out","value":1580.25,"note":"Investimento","category":"Investimento","categoryKey":"investimento","at":"2026-11-10T01:57:54.877Z","prev":0,"debtorId":"","myDebtId":"","myDebtInstallment":0},{"id":"rng4mmdn1e74e","account":"conta","type":"out","value":60.21,"note":"Nubank","category":"Nubank","categoryKey":"nubank","at":"2026-11-10T01:54:08.654Z","prev":0,"debtorId":"","myDebtId":"","myDebtInstallment":0},{"id":"u1rxa4ac1cx1p","account":"conta","type":"out","value":143.89,"note":"Pagamento Nubank","category":"Pagamento Nubank","categoryKey":"pagamento nubank","myDebtId":"eosu47oug0514","myDebtInstallment":1,"at":"2026-11-10T01:53:08.941Z","prev":0,"debtorId":""},{"id":"9bd9m92bps7dw","account":"conta","type":"out","value":400,"note":"Inter","category":"Inter","categoryKey":"inter","at":"2026-11-09T20:29:06.788Z","prev":0,"debtorId":"","myDebtId":"","myDebtInstallment":0},{"id":"6ih6edfzphjk5","account":"conta","type":"in","value":1230.98,"note":"Venda alelo","category":"Venda Alelo","categoryKey":"venda alelo","at":"2026-11-09T20:20:49.349Z","prev":0,"debtorId":"","myDebtId":"","myDebtInstallment":0},{"id":"4a58ls62pev0w","account":"conta","type":"out","value":285.4,"note":"Cartão visa","category":"Cartao Visa","categoryKey":"cartao visa","at":"2026-11-09T20:18:44.240Z","prev":0,"debtorId":"","myDebtId":"","myDebtInstallment":0},{"id":"j1zvx3b1h9an1","account":"vale1","type":"out","value":65.12,"note":"Epa","category":"Epa","categoryKey":"epa","at":"2026-11-08T23:42:41.437Z","prev":0,"debtorId":"","myDebtId":"","myDebtInstallment":0},{"id":"xgj8xb6xh8m4g","account":"vale2","type":"out","value":32,"note":"Almoço","category":"Almoco","categoryKey":"almoco","at":"2026-11-08T23:42:09.664Z","prev":0,"debtorId":"","myDebtId":"","myDebtInstallment":0},{"id":"6e7lb8fzh8cb6","account":"vale2","type":"out","value":32.5,"note":"Almoço","category":"Almoco","categoryKey":"almoco","at":"2026-11-08T23:41:56.946Z","prev":0,"debtorId":"","myDebtId":"","myDebtInstallment":0},{"id":"ngp6lncxh6lf5","account":"conta","type":"out","value":33,"note":"Lanche","category":"Lanche","categoryKey":"lanche","at":"2026-11-08T23:40:35.441Z","prev":0,"debtorId":"","myDebtId":"","myDebtInstallment":0},{"id":"56n6y6pbh6bda","account":"conta","type":"out","value":56.63,"note":"Hot dog","category":"Hot Dog","categoryKey":"hot dog","at":"2026-11-08T23:40:22.414Z","prev":0,"debtorId":"","myDebtId":"","myDebtInstallment":0},{"id":"nnsvfznj2xww5","account":"conta","type":"out","value":20,"note":"Coca","category":"Coca","categoryKey":"coca","at":"2026-11-08T00:14:09.605Z","prev":0,"debtorId":"","myDebtId":"","myDebtInstallment":0},{"id":"2ukypnuv2xn10","account":"conta","type":"out","value":6,"note":"Metro","category":"Metro","categoryKey":"metro","at":"2026-11-08T00:13:56.820Z","prev":0,"debtorId":"","myDebtId":"","myDebtInstallment":0},{"id":"shjfl7kto7wl4","account":"conta","type":"out","value":6,"note":"Metro","category":"Metro","categoryKey":"metro","at":"2026-11-07T17:22:01.528Z","prev":0,"debtorId":"","myDebtId":"","myDebtInstallment":0},{"id":"wwcxy49fy4mtg","account":"conta","type":"out","value":150,"note":"Chá","category":"Cha","categoryKey":"cha","at":"2026-11-07T05:11:38.884Z","prev":0,"debtorId":"","myDebtId":"","myDebtInstallment":0},{"id":"oud9glcphdyvr","account":"conta","type":"out","value":0.16,"note":"","category":"Sem Categoria","categoryKey":"sem categoria","at":"2026-11-06T21:23:00.951Z","prev":0,"debtorId":"","myDebtId":"","myDebtInstallment":0},{"id":"l2dg29xczczj0","account":"vale1","type":"out","value":8.67,"note":"","category":"Sem Categoria","categoryKey":"sem categoria","at":"2026-11-06T12:58:22.044Z","prev":0,"debtorId":"","myDebtId":"","myDebtInstallment":0},{"id":"l1xj37hmbhj98","account":"vale1","type":"out","value":17.96,"note":"","category":"Sem Categoria","categoryKey":"sem categoria","at":"2026-11-06T01:50:03.452Z","prev":0,"debtorId":"","myDebtId":"","myDebtInstallment":0},{"id":"qkptn8t2bh7w7","account":"vale1","type":"out","value":5.98,"note":"","category":"Sem Categoria","categoryKey":"sem categoria","at":"2026-11-06T01:49:48.727Z","prev":0,"debtorId":"","myDebtId":"","myDebtInstallment":0},{"id":"1e1kdcqmbgu1j","account":"vale2","type":"out","value":9.17,"note":"","category":"Sem Categoria","categoryKey":"sem categoria","at":"2026-11-06T01:49:30.775Z","prev":0,"debtorId":"","myDebtId":"","myDebtInstallment":0},{"id":"a0hdq48vbg5o5","account":"vale2","type":"out","value":24,"note":"","category":"Sem Categoria","categoryKey":"sem categoria","at":"2026-11-06T01:48:59.189Z","prev":0,"debtorId":"","myDebtId":"","myDebtInstallment":0},{"id":"wtae32g3bfzqs","account":"vale2","type":"out","value":24,"note":"","category":"Sem Categoria","categoryKey":"sem categoria","at":"2026-11-06T01:48:51.508Z","prev":0,"debtorId":"","myDebtId":"","myDebtInstallment":0},{"id":"suqn4ltybfudh","account":"vale2","type":"out","value":31.8,"note":"","category":"Sem Categoria","categoryKey":"sem categoria","at":"2026-11-06T01:48:44.549Z","prev":0,"debtorId":"","myDebtId":"","myDebtInstallment":0},{"id":"umwfgy9sjuqfq","account":"vale1","type":"out","value":5.98,"note":"Café","category":"Cafe","categoryKey":"cafe","at":"2026-11-05T12:56:30.038Z","prev":0,"debtorId":"","myDebtId":"","myDebtInstallment":0},{"id":"mlff96gtl6t7s","account":"conta","type":"out","value":88.11,"note":"Freios bike","category":"Freios Bike","categoryKey":"freios bike","at":"2026-11-04T20:46:06.952Z","prev":0,"debtorId":"","myDebtId":"","myDebtInstallment":0},{"id":"4xllyulvie24m","account":"vale2","type":"out","value":16.15,"note":"Café","category":"Cafe","categoryKey":"cafe","at":"2026-11-04T19:27:46.246Z","prev":0,"debtorId":"","myDebtId":"","myDebtInstallment":0},{"id":"a5yveudkgmp11","account":"conta","type":"out","value":3.51,"note":"Justiça eleitoral","category":"Justica Eleitoral","categoryKey":"justica eleitoral","at":"2026-11-04T18:38:29.941Z","prev":0,"debtorId":"","myDebtId":"","myDebtInstallment":0},{"id":"htgv7nbuebtug","account":"vale1","type":"out","value":11.9,"note":"Energético","category":"Energetico","categoryKey":"energetico","at":"2026-11-04T17:34:03.736Z","prev":0,"debtorId":"","myDebtId":"","myDebtInstallment":0},{"id":"asm84e4pgk4gl","account":"vale1","type":"out","value":52,"note":"Mercado","category":"Mercado","categoryKey":"mercado","at":"2026-11-04T01:48:43.797Z","prev":0,"debtorId":"","myDebtId":"","myDebtInstallment":0},{"id":"bdmagzdbgj9bt","account":"conta","type":"out","value":45,"note":"Cortar cabelo","category":"Cortar Cabelo","categoryKey":"cortar cabelo","at":"2026-11-04T01:48:03.449Z","prev":0,"debtorId":"","myDebtId":"","myDebtInstallment":0},{"id":"qzbvyua0tjzqi","account":"conta","type":"in","value":1200,"note":"Recebido de Pai","category":"Recebimento","categoryKey":"recebimento","debtorId":"lndsa4olx1r0s","at":"2026-11-03T15:04:46.505Z","prev":0,"myDebtId":"","myDebtInstallment":0},{"id":"g7tr2ro3lz18v","account":"conta","type":"out","value":1037.97,"note":"Ap","category":"Ap","categoryKey":"ap","at":"2026-11-02T18:44:45.199Z","prev":0,"debtorId":"","myDebtId":"","myDebtInstallment":0},{"id":"sr784noxf5n0l","account":"conta","type":"out","value":4001.99,"note":"Cartão Amex","category":"Cartao Amex","categoryKey":"cartao amex","at":"2026-11-02T15:33:56.037Z","prev":0,"debtorId":"","myDebtId":"","myDebtInstallment":0},{"id":"3h5jf34pdogl5","account":"vale1","type":"out","value":16.95,"note":"Bruna","category":"Bruna","categoryKey":"bruna","at":"2026-11-02T14:52:34.937Z","prev":0,"debtorId":"","myDebtId":"","myDebtInstallment":0},{"id":"dc6da2cznvtgr","account":"vale2","type":"out","value":61.29,"note":"","category":"Sem Categoria","categoryKey":"sem categoria","at":"2026-11-02T02:50:28.203Z","prev":0,"debtorId":"","myDebtId":"","myDebtInstallment":0},{"id":"7zwgd2i9nts8w","account":"vale2","type":"out","value":65,"note":"Epa","category":"Epa","categoryKey":"epa","at":"2026-11-02T02:48:53.312Z","prev":0,"debtorId":"","myDebtId":"","myDebtInstallment":0},{"id":"bqry8kz5rmva6","account":"vale1","type":"out","value":54.22,"note":"Epa","category":"Epa","categoryKey":"epa","at":"2026-10-31T18:59:56.766Z","prev":0,"debtorId":"","myDebtId":"","myDebtInstallment":0},{"id":"fp1zl7y1rmmvw","account":"vale1","type":"out","value":56.5,"note":"Epa","category":"Epa","categoryKey":"epa","at":"2026-10-31T18:59:45.884Z","prev":0,"debtorId":"","myDebtId":"","myDebtInstallment":0},{"id":"i9oh3igdrme1a","account":"vale1","type":"out","value":967.19,"note":"Bruna","category":"Bruna","categoryKey":"bruna","at":"2026-10-31T18:59:34.414Z","prev":0,"debtorId":"","myDebtId":"","myDebtInstallment":0},{"id":"tor2o8m5rlcsu","account":"conta","type":"out","value":2,"note":"Mãe","category":"Mae","categoryKey":"mae","at":"2026-10-31T18:58:46.158Z","prev":0,"debtorId":"","myDebtId":"","myDebtInstallment":0},{"id":"c9ii6cilrl9qn","account":"conta","type":"out","value":14.09,"note":"Películas","category":"Peliculas","categoryKey":"peliculas","at":"2026-10-31T18:58:42.191Z","prev":0,"debtorId":"","myDebtId":"","myDebtInstallment":0},{"id":"oixb1h62htko1","account":"vale1","type":"out","value":36.42,"note":"Epa","category":"Epa","categoryKey":"epa","at":"2026-10-30T21:37:27.265Z","prev":0,"debtorId":"","myDebtId":"","myDebtInstallment":0},{"id":"hssjtkxuhslfe","account":"vale2","type":"out","value":65,"note":"Almoço","category":"Almoco","categoryKey":"almoco","at":"2026-10-30T21:36:41.594Z","prev":0,"debtorId":"","myDebtId":"","myDebtInstallment":0},{"id":"be1ykopk055ps","account":"conta","type":"out","value":30,"note":"Chá","category":"Cha","categoryKey":"cha","at":"2026-10-29T20:34:48.496Z","prev":0,"debtorId":"","myDebtId":"","myDebtInstallment":0},{"id":"fdkfhmfizfwwp","account":"conta","type":"out","value":15,"note":"Coxinha","category":"Coxinha","categoryKey":"coxinha","at":"2026-10-29T20:15:10.681Z","prev":0,"debtorId":"","myDebtId":"","myDebtInstallment":0},{"id":"kk4ujb39tju9a","account":"conta","type":"out","value":8.08,"note":"Mercado","category":"Mercado","categoryKey":"mercado","at":"2026-10-29T17:30:16.174Z","prev":0,"debtorId":"","myDebtId":"","myDebtInstallment":0},{"id":"2vexxbocssao9","account":"conta","type":"out","value":20.9,"note":"Bruna","category":"Bruna","categoryKey":"bruna","at":"2026-10-29T17:08:51.081Z","prev":0,"debtorId":"","myDebtId":"","myDebtInstallment":0},{"id":"5pgg3aoas4kxu","account":"vale1","type":"out","value":11.67,"note":"Zeca","category":"Zeca","categoryKey":"zeca","at":"2026-10-29T16:50:24.642Z","prev":0,"debtorId":"","myDebtId":"","myDebtInstallment":0},{"id":"4cr42l69s2zb0","account":"vale1","type":"out","value":106.12,"note":"Carne","category":"Carne","categoryKey":"carne","at":"2026-10-29T16:49:09.948Z","prev":0,"debtorId":"","myDebtId":"","myDebtInstallment":0},{"id":"2obwssd0mnbug","account":"conta","type":"out","value":133.01,"note":"Internet","category":"Internet","categoryKey":"internet","at":"2026-10-29T14:17:01.624Z","prev":0,"debtorId":"","myDebtId":"","myDebtInstallment":0},{"id":"znzdwjwv1vbf0","account":"conta","type":"out","value":197.26,"note":"Investimentos","category":"Investimentos","categoryKey":"investimentos","at":"2026-10-29T04:35:22.380Z","prev":0,"debtorId":"","myDebtId":"","myDebtInstallment":0},{"id":"drqlsnqd1ukut","account":"conta","type":"in","value":2771.48,"note":"Salário","category":"Salario","categoryKey":"salario","at":"2026-10-29T04:34:47.957Z","prev":0,"debtorId":"","myDebtId":"","myDebtInstallment":0},{"id":"mezhfbbbnwalp","account":"conta","type":"out","value":6,"note":"Loteria","category":"Loteria","categoryKey":"loteria","at":"2026-10-28T22:04:13.357Z","prev":0,"debtorId":"","myDebtId":"","myDebtInstallment":0},{"id":"28215730818695","account":"conta","type":"out","value":29.49,"prev":3471.49,"note":"Gasto via Alexa","debtorId":"","myDebtId":"","myDebtInstallment":0,"at":"2026-10-28T21:57:30.818678Z","category":"Gasto Via Alexa","categoryKey":"gasto via alexa"},{"id":"xi52fp0kkfxh9","account":"vale1","type":"in","value":2097.2,"note":"","category":"Sem Categoria","categoryKey":"sem categoria","at":"2026-10-28T20:27:31.005Z","prev":0,"debtorId":"","myDebtId":"","myDebtInstallment":0},{"id":"wmfixxr3kf1za","account":"vale2","type":"in","value":10.48,"note":"","category":"Sem Categoria","categoryKey":"sem categoria","at":"2026-10-28T20:26:50.182Z","prev":0,"debtorId":"","myDebtId":"","myDebtInstallment":0},{"id":"d0ntrmutkegq7","account":"vale2","type":"out","value":66.5,"note":"Subway","category":"Subway","categoryKey":"subway","at":"2026-10-28T20:26:22.639Z","prev":0,"debtorId":"","myDebtId":"","myDebtInstallment":0},{"id":"x02or414ke7hb","account":"vale2","type":"in","value":895.01,"note":"Vale","category":"Vale","categoryKey":"vale","at":"2026-10-28T20:26:10.655Z","prev":0,"debtorId":"","myDebtId":"","myDebtInstallment":0},{"id":"t08ulxgnk9w0t","account":"conta","type":"out","value":150,"note":"Cha","category":"Cha","categoryKey":"cha","at":"2026-10-28T20:22:49.181Z","prev":0,"debtorId":"","myDebtId":"","myDebtInstallment":0},{"id":"tixdrldnsmc6m","account":"conta","type":"out","value":6,"note":"Loteria","category":"Loteria","categoryKey":"loteria","at":"2026-10-27T14:40:54.574Z","prev":0,"debtorId":"","myDebtId":"","myDebtInstallment":0},{"id":"ks4sy3n8slqr9","account":"conta","type":"out","value":100,"note":"Chá","category":"Cha","categoryKey":"cha","at":"2026-10-27T14:40:26.805Z","prev":0,"debtorId":"","myDebtId":"","myDebtInstallment":0},{"id":"53g6cupp0pgl0","account":"conta","type":"out","value":6,"note":"Loteria","category":"Loteria","categoryKey":"loteria","at":"2026-10-27T01:39:30.996Z","prev":0,"debtorId":"","myDebtId":"","myDebtInstallment":0},{"id":"zwy5lbb20on6n","account":"conta","type":"out","value":25,"note":"Chá","category":"Cha","categoryKey":"cha","at":"2026-10-27T01:38:52.895Z","prev":0,"debtorId":"","myDebtId":"","myDebtInstallment":0},{"id":"wj7d6b7a0oiti","account":"conta","type":"out","value":12.52,"note":"Padaria","category":"Padaria","categoryKey":"padaria","at":"2026-10-27T01:38:47.238Z","prev":0,"debtorId":"","myDebtId":"","myDebtInstallment":0},{"id":"qnffc1eefee5g","account":"conta","type":"out","value":60,"note":"","category":"Sem Categoria","categoryKey":"sem categoria","at":"2026-10-26T15:43:02.692Z","prev":0,"debtorId":"","myDebtId":"","myDebtInstallment":0},{"id":"91waqzxnbebqg","account":"conta","type":"out","value":74.34,"note":"Vivo","category":"Vivo","categoryKey":"vivo","at":"2026-10-26T13:51:01.096Z","prev":0,"debtorId":"","myDebtId":"","myDebtInstallment":0},{"id":"v41enl2i7hylu","account":"conta","type":"out","value":51.49,"note":"Hambúrguer","category":"Hamburguer","categoryKey":"hamburguer","at":"2026-10-25T02:26:19.890Z","prev":0,"debtorId":"","myDebtId":"","myDebtInstallment":0},{"id":"p2es1eax7ccdq","account":"conta","type":"out","value":34.78,"note":"Lanche","category":"Lanche","categoryKey":"lanche","at":"2026-10-25T02:21:57.806Z","prev":0,"debtorId":"","myDebtId":"","myDebtInstallment":0},{"id":"1vc7tc50oj88o","account":"conta","type":"out","value":200,"note":"Laura","category":"Laura","categoryKey":"laura","at":"2026-10-24T17:35:26.328Z","prev":0,"debtorId":"","myDebtId":"","myDebtInstallment":0},{"id":"48dvyvq43khsw","account":"conta","type":"in","value":1000,"note":"Aluguel","category":"Aluguel","categoryKey":"aluguel","at":"2026-10-23T15:00:47.264Z","prev":0,"debtorId":"","myDebtId":"","myDebtInstallment":0},{"id":"hr7yhy8p3k40f","account":"conta","type":"in","value":3071.68,"note":"Salário","category":"Salario","categoryKey":"salario","at":"2026-10-23T15:00:29.391Z","prev":0,"debtorId":"","myDebtId":"","myDebtInstallment":0},{"id":"bwo32vndze9ox","account":"conta","type":"out","value":32,"note":"Almoço","category":"Almoco","categoryKey":"almoco","at":"2026-10-20T17:52:53.649Z","prev":0,"debtorId":"","myDebtId":"","myDebtInstallment":0},{"id":"m6og8pov95kcg","account":"vale1","type":"out","value":7.67,"note":"Café","category":"Cafe","categoryKey":"cafe","at":"2026-10-19T12:50:31.360Z","prev":0,"debtorId":"","myDebtId":"","myDebtInstallment":0},{"id":"gntmpyx28wgpo","account":"conta","type":"out","value":25,"note":"Açaí","category":"Acai","categoryKey":"acai","at":"2026-10-18T19:55:40.572Z","prev":0,"debtorId":"","myDebtId":"","myDebtInstallment":0},{"id":"e3all0sp615tj","account":"conta","type":"out","value":12,"note":"","category":"Sem Categoria","categoryKey":"sem categoria","at":"2026-10-18T18:35:20.887Z","prev":0,"debtorId":"","myDebtId":"","myDebtInstallment":0},{"id":"s4yssawy5zr8h","account":"conta","type":"out","value":150,"note":"Chá","category":"Cha","categoryKey":"cha","at":"2026-10-18T18:34:15.329Z","prev":0,"debtorId":"","myDebtId":"","myDebtInstallment":0},{"id":"in22u7265z4tg","account":"vale1","type":"in","value":13.67,"note":"Ajuste de saldo","category":"Ajuste de Saldo","categoryKey":"ajuste de saldo","at":"2026-10-18T18:33:46.276Z","prev":0,"debtorId":"","myDebtId":"","myDebtInstallment":0},{"id":"v0q368y35x1yf","account":"vale1","type":"out","value":284.87,"note":"Epa","category":"Epa","categoryKey":"epa","at":"2026-10-18T18:32:09.255Z","prev":0,"debtorId":"","myDebtId":"","myDebtInstallment":0},{"id":"f98x7ecgze8s9","account":"conta","type":"out","value":6.75,"note":"Uber","category":"Uber","categoryKey":"uber","at":"2026-10-16T13:06:15.417Z","prev":0,"debtorId":"","myDebtId":"","myDebtInstallment":0},{"id":"unbyheyqrbdf4","account":"vale2","type":"out","value":30,"note":"Almoço","category":"Almoco","categoryKey":"almoco","at":"2026-10-15T16:32:18.352Z","prev":0,"debtorId":"","myDebtId":"","myDebtInstallment":0},{"id":"fus0mrw2ni61l","account":"conta","type":"out","value":8,"note":"Cigarro","category":"Cigarro","categoryKey":"cigarro","at":"2026-10-15T14:45:36.921Z","prev":0,"debtorId":"","myDebtId":"","myDebtInstallment":0},{"id":"4xs6yb8ikedcl","account":"vale1","type":"out","value":34.22,"note":"Epa","category":"Epa","categoryKey":"epa","at":"2026-10-15T13:18:40.917Z","prev":0,"debtorId":"","myDebtId":"","myDebtInstallment":0},{"id":"rzp5djdyke67j","account":"vale1","type":"out","value":5.58,"note":"Cafe","category":"Cafe","categoryKey":"cafe","at":"2026-10-15T13:18:31.663Z","prev":0,"debtorId":"","myDebtId":"","myDebtInstallment":0},{"id":"cgdajdslke0ti","account":"vale1","type":"out","value":7.98,"note":"Café","category":"Cafe","categoryKey":"cafe","at":"2026-10-15T13:18:24.678Z","prev":0,"debtorId":"","myDebtId":"","myDebtInstallment":0},{"id":"chaegv4qkd6um","account":"vale2","type":"out","value":30,"note":"Almoço","category":"Almoco","categoryKey":"almoco","at":"2026-10-15T13:17:45.838Z","prev":0,"debtorId":"","myDebtId":"","myDebtInstallment":0},{"id":"7dj2rvaokc2lp","account":"conta","type":"out","value":30,"note":"Cerveja-galo","category":"Cerveja Galo","categoryKey":"cerveja galo","at":"2026-10-15T13:16:53.677Z","prev":0,"debtorId":"","myDebtId":"","myDebtInstallment":0},{"id":"2lcyicaukbuvl","account":"conta","type":"out","value":20,"note":"Mãe","category":"Mae","categoryKey":"mae","at":"2026-10-15T13:16:43.665Z","prev":0,"debtorId":"","myDebtId":"","myDebtInstallment":0},{"id":"qq4eiq9cormn9","account":"vale1","type":"out","value":10.27,"note":"Café","category":"Cafe","categoryKey":"cafe","at":"2026-10-13T12:57:39.429Z","prev":0,"debtorId":"","myDebtId":"","myDebtInstallment":0},{"id":"jdhaaint47772","account":"vale1","type":"in","value":109.94,"note":"Crédito","category":"Credito","categoryKey":"credito","at":"2026-10-13T03:21:53.966Z","prev":0,"debtorId":"","myDebtId":"","myDebtInstallment":0},{"id":"dg88uvwz45z2m","account":"vale2","type":"in","value":41.46,"note":"Crédito","category":"Credito","categoryKey":"credito","at":"2026-10-13T03:20:56.782Z","prev":0,"debtorId":"","myDebtId":"","myDebtInstallment":0},{"id":"ym4lboud45kzs","account":"vale2","type":"in","value":41.46,"note":"Crédito","category":"Credito","categoryKey":"credito","at":"2026-10-13T03:20:38.536Z","prev":0,"debtorId":"","myDebtId":"","myDebtInstallment":0},{"id":"51o3ihitzu7h9","account":"vale2","type":"out","value":32.5,"note":"Janta","category":"Janta","categoryKey":"janta","at":"2026-10-13T01:19:49.341Z","prev":0,"debtorId":"","myDebtId":"","myDebtInstallment":0},{"id":"y1uvagtjzu1va","account":"vale2","type":"out","value":32.5,"note":"Almoço","category":"Almoco","categoryKey":"almoco","at":"2026-10-13T01:19:42.070Z","prev":0,"debtorId":"","myDebtId":"","myDebtInstallment":0},{"id":"zg9w4o6qztfat","account":"conta","type":"in","value":100,"note":"Recebimento de dívida","category":"Recebimento de Divida","categoryKey":"recebimento de divida","at":"2026-10-13T01:19:12.821Z","prev":0,"debtorId":"","myDebtId":"","myDebtInstallment":0},{"id":"058jr88scaapt","account":"conta","type":"in","value":3.69,"note":"Entrada","category":"Entrada","categoryKey":"entrada","at":"2026-10-11T21:32:43.073Z","prev":0,"debtorId":"","myDebtId":"","myDebtInstallment":0},{"id":"gvo171rfca11z","account":"conta","type":"out","value":200,"note":"Parcela 1/4 Relógio Bruna","category":"Parcela 1 4 Relogio Bruna","categoryKey":"parcela 1 4 relogio bruna","myDebtId":"x4ry9yjpck2z2","myDebtInstallment":1,"at":"2026-10-11T21:32:30.551Z","prev":0,"debtorId":""},{"id":"czbhmbl9c6jo0","account":"conta","type":"out","value":26.46,"note":"Açaí","category":"Acai","categoryKey":"acai","at":"2026-10-11T21:29:48.048Z","prev":0,"debtorId":"","myDebtId":"","myDebtInstallment":0},{"id":"wioabzrs74fc4","account":"vale1","type":"out","value":56.98,"note":"Janta","category":"Janta","categoryKey":"janta","at":"2026-10-11T02:20:24.868Z","prev":0,"debtorId":"","myDebtId":"","myDebtInstallment":0},{"id":"77b9njws73k06","account":"vale2","type":"out","value":88,"note":"Subway","category":"Subway","categoryKey":"subway","at":"2026-10-11T02:19:44.262Z","prev":0,"debtorId":"","myDebtId":"","myDebtInstallment":0},{"id":"35owla9v4rbs6","account":"conta","type":"out","value":7.95,"note":"Uber / Transporte","category":"Uber Transporte","categoryKey":"uber transporte","at":"2026-10-11T01:14:14.502Z","prev":0,"debtorId":"","myDebtId":"","myDebtInstallment":0},{"id":"uznpcwjlonteu","account":"conta","type":"out","value":6.36,"note":"Uber","category":"Uber","categoryKey":"uber","at":"2026-10-10T17:43:36.870Z","prev":0,"debtorId":"","myDebtId":"","myDebtInstallment":0},{"id":"6t2rnr74nu23h","account":"vale2","type":"out","value":56.07,"note":"Bruna","category":"Bruna","categoryKey":"bruna","at":"2026-10-10T17:20:28.445Z","prev":0,"debtorId":"","myDebtId":"","myDebtInstallment":0},{"id":"rajh66ynlnbuu","account":"conta","type":"out","value":6.7,"note":"Uber / Transporte","category":"Uber Transporte","categoryKey":"uber transporte","at":"2026-10-10T16:19:15.270Z","prev":0,"debtorId":"","myDebtId":"","myDebtInstallment":0},{"id":"g7dsdl0p3f18z","account":"conta","type":"out","value":58.48,"note":"Hambúrguer","category":"Hamburguer","categoryKey":"hamburguer","at":"2026-10-09T15:01:09.011Z","prev":0,"debtorId":"","myDebtId":"","myDebtInstallment":0},{"id":"eep2s8cf3bifa","account":"vale1","type":"out","value":7.67,"note":"Café","category":"Cafe","categoryKey":"cafe","at":"2026-10-09T14:58:24.646Z","prev":0,"debtorId":"","myDebtId":"","myDebtInstallment":0},{"id":"oyfqueu08ltzw","account":"conta","type":"out","value":3.51,"note":"Justiça eleitoral","category":"Justica Eleitoral","categoryKey":"justica eleitoral","at":"2026-10-09T00:38:38.108Z","prev":0,"debtorId":"","myDebtId":"","myDebtInstallment":0},{"id":"mmp38uw38khgi","account":"conta","type":"out","value":6,"note":"Água","category":"Agua","categoryKey":"agua","at":"2026-10-09T00:37:35.202Z","prev":0,"debtorId":"","myDebtId":"","myDebtInstallment":0},{"id":"n76cjkoh8kbmc","account":"conta","type":"out","value":150,"note":"Chá","category":"Cha","categoryKey":"cha","at":"2026-10-09T00:37:27.636Z","prev":0,"debtorId":"","myDebtId":"","myDebtInstallment":0},{"id":"r4oxmbxv37jgx","account":"vale1","type":"out","value":29.49,"note":"Gasto rápido","category":"Gasto Rapido","categoryKey":"gasto rapido","at":"2026-10-08T22:07:33.201Z","prev":0,"debtorId":"","myDebtId":"","myDebtInstallment":0},{"id":"bwkhzqj736wvi","account":"vale2","type":"out","value":15.12,"note":"Gasto rápido","category":"Gasto Rapido","categoryKey":"gasto rapido","at":"2026-10-08T22:07:03.918Z","prev":0,"debtorId":"","myDebtId":"","myDebtInstallment":0},{"id":"30lyt2ueki1zq","account":"vale1","type":"out","value":7.67,"note":"Café","category":"Cafe","categoryKey":"cafe","at":"2026-10-08T13:23:51.062Z","prev":0,"debtorId":"","myDebtId":"","myDebtInstallment":0},{"id":"zz5z8zvbqubsr","account":"vale2","type":"out","value":19.58,"note":"Comida","category":"Comida","categoryKey":"comida","at":"2026-10-07T23:33:35.163Z","prev":0,"debtorId":"","myDebtId":"","myDebtInstallment":0},{"id":"eunx9lx4qtuyd","account":"vale2","type":"out","value":65.96,"note":"Comida","category":"Comida","categoryKey":"comida","at":"2026-10-07T23:33:13.333Z","prev":0,"debtorId":"","myDebtId":"","myDebtInstallment":0},{"id":"op7f2461qtas6","account":"vale1","type":"out","value":7.67,"note":"Café","category":"Cafe","categoryKey":"cafe","at":"2026-10-07T23:32:47.190Z","prev":0,"debtorId":"","myDebtId":"","myDebtInstallment":0},{"id":"d7jeijtoqseho","account":"conta","type":"out","value":15.61,"note":"Seda","category":"Seda","categoryKey":"seda","at":"2026-10-07T23:32:05.340Z","prev":0,"debtorId":"","myDebtId":"","myDebtInstallment":0},{"id":"lt41jsobqkpvn","account":"conta","type":"out","value":13,"note":"Uber / Transporte","category":"Uber Transporte","categoryKey":"uber transporte","at":"2026-10-07T23:26:06.851Z","prev":0,"debtorId":"","myDebtId":"","myDebtInstallment":0},{"id":"f682g0mjqj9mq","account":"conta","type":"out","value":65,"note":"Compra short","category":"Compra Short","categoryKey":"compra short","at":"2026-10-07T23:24:59.138Z","prev":0,"debtorId":"","myDebtId":"","myDebtInstallment":0},{"id":"3rrzj31mqicbb","account":"conta","type":"in","value":896.86,"note":"Venda vr","category":"Venda Vr","categoryKey":"venda vr","at":"2026-10-07T23:24:15.959Z","prev":0,"debtorId":"","myDebtId":"","myDebtInstallment":0},{"id":"1hhh1wtuqg9e6","account":"conta","type":"out","value":578.66,"note":"Investimento","category":"Investimento","categoryKey":"investimento","at":"2026-10-07T23:22:38.862Z","prev":0,"debtorId":"","myDebtId":"","myDebtInstallment":0},{"id":"6w3omntzou544","account":"vale1","type":"out","value":7.67,"note":"Café","category":"Cafe","categoryKey":"cafe","at":"2026-10-06T13:01:54.916Z","prev":0,"debtorId":"","myDebtId":"","myDebtInstallment":0},{"id":"9vhsztvwof3dw","account":"conta","type":"out","value":6.49,"note":"Uber / Transporte","category":"Uber Transporte","categoryKey":"uber transporte","at":"2026-10-06T12:50:12.836Z","prev":0,"debtorId":"","myDebtId":"","myDebtInstallment":0},{"id":"lj5m16ays3a50","account":"vale2","type":"out","value":36.22,"note":"Gasto rápido","category":"Gasto Rapido","categoryKey":"gasto rapido","at":"2026-10-05T21:45:14.004Z","prev":0,"debtorId":"","myDebtId":"","myDebtInstallment":0},{"id":"w589e4i5chq9y","account":"vale1","type":"out","value":7.67,"note":"Café","category":"Cafe","categoryKey":"cafe","at":"2026-10-05T14:28:34.246Z","prev":0,"debtorId":"","myDebtId":"","myDebtInstallment":0},{"id":"ch85ra5n3bp5k","account":"conta","type":"out","value":6.7,"prev":0,"note":"Uber","debtorId":"","myDebtId":"","myDebtInstallment":0,"at":"2026-10-04T17:24:10.136Z","category":"Uber","categoryKey":"uber"},{"id":"f9muwpok3bff8","account":"conta","type":"out","value":15,"prev":0,"note":"Coca","debtorId":"","myDebtId":"","myDebtInstallment":0,"at":"2026-10-04T17:23:57.524Z","category":"Coca","categoryKey":"coca"},{"id":"qscksj5j3aiwu","account":"vale1","type":"in","value":65.74,"prev":0,"note":"","debtorId":"","myDebtId":"","myDebtInstallment":0,"at":"2026-10-04T17:23:15.390Z","category":"Sem Categoria","categoryKey":"sem categoria"},{"id":"v4eewcvy39j9v","account":"vale1","type":"out","value":17.28,"prev":0,"note":"","debtorId":"","myDebtId":"","myDebtInstallment":0,"at":"2026-10-04T17:22:29.203Z","category":"Sem Categoria","categoryKey":"sem categoria"},{"id":"bjv3qohc3968l","account":"vale1","type":"out","value":35.89,"prev":0,"note":"","debtorId":"","myDebtId":"","myDebtInstallment":0,"at":"2026-10-04T17:22:12.309Z","category":"Sem Categoria","categoryKey":"sem categoria"},{"id":"8tkgykck38ywd","account":"vale1","type":"out","value":56.79,"prev":0,"note":"","debtorId":"","myDebtId":"","myDebtInstallment":0,"at":"2026-10-04T17:22:02.797Z","category":"Sem Categoria","categoryKey":"sem categoria"},{"id":"q28rzxtz38t4b","account":"vale1","type":"out","value":65.74,"prev":0,"note":"","debtorId":"","myDebtId":"","myDebtInstallment":0,"at":"2026-10-04T17:21:55.307Z","category":"Sem Categoria","categoryKey":"sem categoria"},{"id":"4il6e2ld37xlt","account":"vale2","type":"out","value":52.5,"prev":0,"note":"","debtorId":"","myDebtId":"","myDebtInstallment":0,"at":"2026-10-04T17:21:14.465Z","category":"Sem Categoria","categoryKey":"sem categoria"}],"credit":{"name":"AMEX","used":4371.97,"reserved":0,"tx":[{"id":"xytxpfc8gs99s","type":"expense","value":4371.97,"desc":"","category":"Sem Categoria","categoryKey":"sem categoria","at":"2026-11-27T04:11:27.088Z"}]},"credit2":{"name":"INFINIT","used":1153.75,"reserved":0,"tx":[{"id":"0ha0yxmvgt3dt","type":"expense","value":588.35,"desc":"","category":"Sem Categoria","categoryKey":"sem categoria","at":"2026-11-27T04:12:06.113Z"},{"id":"gu15ft0jf014v","type":"expense","value":347.95,"desc":"","category":"Sem Categoria","categoryKey":"sem categoria","at":"2026-11-18T01:00:30.271Z"},{"id":"snmtowgu3w9vz","type":"expense","value":565.4,"desc":"","category":"Sem Categoria","categoryKey":"sem categoria","at":"2026-11-17T03:01:53.039Z"}]},"debtors":[{"id":"k6qoaw1ecb7qg","name":"Dilson","amount":536,"installmentValue":107.2,"installments":5,"installmentsPaid":1,"reason":"card","phone":"","lastChargedAt":"2026-10-29T13:37:52.621Z","charges":["2026-10-29T13:37:37.919Z","2026-10-29T13:37:52.621Z"],"payments":[{"id":"9ry70xpb13ohi","value":107.2,"at":"2026-11-13T13:44:48.822Z","account":"conta","txId":"851gpu2l13ohi"}],"note":"","payDate":"2026-11-01","paid":false,"paidAt":"","at":"2026-10-04T21:35:44.104Z"},{"id":"v0hsuq9sc850y","name":"Dilson","amount":773.7,"installmentValue":257.9,"installments":3,"installmentsPaid":1,"reason":"card","phone":"","lastChargedAt":"2026-10-29T13:38:00.681Z","charges":["2026-10-29T13:38:00.681Z"],"payments":[{"id":"90udbo2u13ucs","value":257.9,"at":"2026-11-13T13:44:56.427Z","account":"conta","txId":"dmfr3mm813ucr"}],"note":"","payDate":"2026-11-01","paid":false,"paidAt":"","at":"2026-10-04T21:33:20.626Z"},{"id":"qeecs00xgfcen","name":"Lucas","amount":1719,"installmentValue":171.9,"installments":10,"installmentsPaid":2,"note":"","payDate":"2027-01-01","paid":false,"paidAt":"","at":"2026-10-03T13:55:22.895Z","reason":"other","payments":[{"id":"06d7j6n367cos","value":171.9,"at":"2026-10-30T16:12:14.716Z","account":"amex","txId":"r5knthes67cos"},{"id":"1sof5cx3nvh95","value":171.9,"at":"2026-11-30T02:40:59.417Z","account":"conta","txId":"gf7jz8xpnvh95"}],"phone":"","lastChargedAt":"2026-10-29T13:37:30.321Z","charges":["2026-10-29T04:38:24.251Z","2026-10-29T13:37:19.340Z","2026-10-29T13:37:30.321Z"]},{"id":"kler0dqobgw3r","name":"André","amount":864,"installmentValue":288,"installments":3,"installmentsPaid":0,"note":"","payDate":"2026-12-01","paid":false,"paidAt":"","at":"2026-09-15T23:42:22.599Z","reason":"other","payments":[{"id":"4qr54ojlhraz0","value":282,"at":"2026-10-30T21:35:41.388Z","account":"conta","txId":"cbairh47hraz0"}],"phone":"","lastChargedAt":"2026-10-29T13:38:10.487Z","charges":["2026-10-04T17:32:36.151Z","2026-10-04T21:20:17.318Z","2026-10-29T13:38:10.487Z"]},{"id":"lndsa4olx1r0s","name":"Pai","amount":4800,"installmentValue":1200,"installments":4,"installmentsPaid":2,"note":"","payDate":"2027-01-01","paid":false,"paidAt":"","at":"2026-09-10T02:36:32.140Z","reason":"other","payments":[{"id":"fonxoqhdtjzqi","value":1200,"at":"2026-11-03T15:04:46.505Z","account":"conta","txId":"qzbvyua0tjzqi"},{"id":"fiw0ynhfnvn0z","value":1200,"at":"2026-11-30T02:41:06.898Z","account":"conta","txId":"ih158mhrnvn0z"}],"phone":"","lastChargedAt":"","charges":[]}],"myDebts":[{"id":"uoidyniqer1ne","name":"Presente bruna","amount":98.4,"installmentValue":98.4,"installments":2,"installmentsPaid":0,"note":"","payDate":"","paid":false,"paidAt":"","at":"2026-11-18T00:53:31.034Z","reason":"card","payments":[]},{"id":"5skyo8863uhgq","name":"Gta 6","amount":137.49,"installmentValue":137.49,"installments":4,"installmentsPaid":0,"note":"","payDate":"2026-12-10","paid":false,"paidAt":"","at":"2026-11-17T03:00:29.546Z","reason":"card","payments":[]},{"id":"78wvcq733tyjc","name":"Tenis nike","amount":139.19,"installmentValue":139.19,"installments":4,"installmentsPaid":0,"note":"","payDate":"2026-12-10","paid":false,"paidAt":"","at":"2026-11-17T03:00:05.016Z","reason":"card","payments":[]},{"id":"v5pgrtdc3sbme","name":"Camisa galo","amount":73.21,"installmentValue":73.21,"installments":5,"installmentsPaid":0,"note":"","payDate":"2026-12-10","paid":false,"paidAt":"","at":"2026-11-17T02:58:48.662Z","reason":"card","payments":[]},{"id":"7nrvob8pg0mnt","name":"Inter","amount":7.95,"installmentValue":7.95,"installments":1,"installmentsPaid":1,"note":"","payDate":"2026-11-20","paid":true,"paidAt":"2026-11-09T20:50:08.655Z","at":"2026-11-02T15:58:01.913Z","reason":"card","payments":[{"id":"op8943umqj91r","value":7.95,"account":"none","at":"2026-11-09T20:50:08.655Z"}]},{"id":"eosu47oug0514","name":"Nubank","amount":143.89,"installmentValue":143.89,"installments":1,"installmentsPaid":1,"note":"","payDate":"2026-11-20","paid":true,"paidAt":"2026-11-10T01:53:08.941Z","at":"2026-11-02T15:57:39.064Z","reason":"card","payments":[{"id":"gkrwalgq1cx1p","value":143.89,"account":"conta","at":"2026-11-10T01:53:08.941Z"}]},{"id":"x4ry9yjpck2z2","name":"Relógio Bruna","amount":200,"installmentValue":200,"installments":4,"installmentsPaid":2,"note":"","payDate":"2026-10-20","paid":false,"paidAt":"","at":"2026-10-04T21:42:37.838Z","reason":"card","payments":[{"id":"gndbbfhlca11z","value":200,"account":"conta","at":"2026-10-11T21:32:30.551Z"},{"id":"lw9mdpz6qj1zw","value":200,"account":"none","at":"2026-11-09T20:49:59.516Z"}]}],"routineLog":[{"id":"yhywio48sapzw","action":"done","habit":"Academia","at":"2026-09-12T02:46:51.164Z"},{"id":"5q844irjsamgp","action":"undo","habit":"Academia","at":"2026-09-12T02:46:46.585Z"},{"id":"onl9q4oqsalov","action":"done","habit":"Academia","at":"2026-09-12T02:46:45.583Z"},{"id":"mroy6ya9sajcf","action":"add","habit":"Academia","at":"2026-09-12T02:46:42.543Z"}],"skills":{"estudar":0,"treinar":25,"trabalhar":0},"goals":[],"investments":{"total":21472.48,"history":[{"type":"set","value":10413,"balanceAfter":10413,"note":"Ajuste de Saldo","at":"2026-10-04T18:43:38.189Z"},{"type":"add","value":8586,"balanceAfter":18999,"note":"Aporte","at":"2026-10-04T18:44:04.913Z"},{"type":"add","value":594.74,"balanceAfter":19593.74,"note":"Aporte","at":"2026-10-07T23:27:43.935Z"},{"type":"add","value":29.6,"balanceAfter":19623.34,"note":"Rendimento","at":"2026-10-11T21:34:06.629Z"},{"type":"add","value":97.09,"balanceAfter":19720.43,"note":"Rendimentos","at":"2026-10-28T22:06:02.828Z"},{"type":"add","value":25.44,"balanceAfter":19745.87,"note":"Rendimentos","at":"2026-11-02T18:11:03.303Z"},{"type":"add","value":33.64,"balanceAfter":19779.51,"note":"Aporte","at":"2026-11-10T01:46:54.025Z"},{"type":"add","value":1580.25,"balanceAfter":21359.76,"note":"Aporte","at":"2026-11-10T01:58:26.260Z"},{"type":"add","value":16.68,"balanceAfter":21376.44,"note":"Rendimentos","at":"2026-11-12T02:18:02.544Z"},{"type":"add","value":25.46,"balanceAfter":21401.899999999998,"note":"Rendimentos","at":"2026-11-15T14:43:57.722Z"},{"type":"add","value":70.58,"balanceAfter":21472.48,"note":"Rendimento","at":"2026-11-27T04:17:07.703Z"}]},"dailyStats":{"2026-09-09":{"done":0,"total":0,"percent":0},"2026-09-10":{"done":0,"total":0,"percent":0},"2026-09-11":{"done":1,"total":1,"percent":100},"2026-09-12":{"done":0,"total":1,"percent":0},"2026-09-15":{"done":0,"total":1,"percent":0},"2026-09-18":{"done":0,"total":1,"percent":0},"2026-09-21":{"done":0,"total":1,"percent":0},"2026-09-22":{"done":0,"total":1,"percent":0},"2026-09-26":{"done":0,"total":1,"percent":0},"2026-09-29":{"done":0,"total":1,"percent":0},"2026-10-03":{"done":0,"total":1,"percent":0},"2026-10-04":{"done":0,"total":1,"percent":0},"2026-10-05":{"done":0,"total":1,"percent":0},"2026-10-06":{"done":0,"total":1,"percent":0},"2026-10-07":{"done":0,"total":1,"percent":0},"2026-10-08":{"done":0,"total":1,"percent":0},"2026-10-09":{"done":0,"total":1,"percent":0},"2026-10-10":{"done":0,"total":1,"percent":0},"2026-10-11":{"done":0,"total":1,"percent":0},"2026-10-12":{"done":0,"total":1,"percent":0},"2026-10-13":{"done":0,"total":1,"percent":0},"2026-10-15":{"done":0,"total":1,"percent":0},"2026-10-16":{"done":0,"total":1,"percent":0},"2026-10-18":{"done":0,"total":1,"percent":0},"2026-10-19":{"done":0,"total":1,"percent":0},"2026-10-20":{"done":0,"total":1,"percent":0},"2026-10-23":{"done":0,"total":1,"percent":0},"2026-10-24":{"done":0,"total":1,"percent":0},"2026-10-25":{"done":0,"total":1,"percent":0},"2026-10-26":{"done":0,"total":1,"percent":0},"2026-10-27":{"done":0,"total":1,"percent":0},"2026-10-28":{"done":0,"total":1,"percent":0},"2026-10-29":{"done":0,"total":1,"percent":0},"2026-10-30":{"done":0,"total":1,"percent":0},"2026-10-31":{"done":0,"total":1,"percent":0},"2026-11-01":{"done":0,"total":1,"percent":0},"2026-11-02":{"done":0,"total":1,"percent":0},"2026-11-03":{"done":0,"total":1,"percent":0},"2026-11-04":{"done":0,"total":1,"percent":0},"2026-11-05":{"done":0,"total":1,"percent":0},"2026-11-06":{"done":0,"total":1,"percent":0},"2026-11-07":{"done":0,"total":1,"percent":0},"2026-11-08":{"done":0,"total":1,"percent":0},"2026-11-09":{"done":0,"total":1,"percent":0},"2026-11-10":{"done":0,"total":1,"percent":0},"2026-11-11":{"done":0,"total":1,"percent":0},"2026-11-13":{"done":0,"total":1,"percent":0},"2026-11-14":{"done":0,"total":1,"percent":0},"2026-11-15":{"done":0,"total":1,"percent":0},"2026-11-16":{"done":0,"total":1,"percent":0},"2026-11-17":{"done":0,"total":1,"percent":0},"2026-11-18":{"done":0,"total":1,"percent":0},"2026-11-23":{"done":0,"total":1,"percent":0},"2026-11-27":{"done":0,"total":1,"percent":0},"2026-11-29":{"done":0,"total":1,"percent":0}},"focusSession":{"habitId":"qfp42sybsajcf","secondsLeft":1500,"running":false},"lastUpdatedAt":"2026-11-30T12:18:21.065Z"};
const DEF={
  appName: CFG.appName || 'weedverso',
  userName: CFG.userName || (IS_DEFAULT_USER ? 'João' : 'Usuário'),
  xp: CFG.defaultXp !== undefined ? CFG.defaultXp : (IS_DEFAULT_USER ? JOAO_RECOVERED_STATE.xp : 0),
  streak: IS_DEFAULT_USER ? JOAO_RECOVERED_STATE.streak : 0,
  routineDone: false,
  lastDate: today(),
  habits: CFG.defaultHabits || (IS_DEFAULT_USER ? JOAO_RECOVERED_STATE.habits : [
    {id:'hab-1',name:'Água (2L)',goal:'2000ml',done:false,date:today(),lastDoneAt:'',skillTag:'saude'},
    {id:'hab-2',name:'Exercício / Treino',goal:'45 min',done:false,date:today(),lastDoneAt:'',skillTag:'treinar'}
  ]),
  balances: CFG.defaultBalances || (IS_DEFAULT_USER ? JOAO_RECOVERED_STATE.balances : {
    conta: {label:'Conta Principal',amount:0},
    reserva: {label:'Reserva',amount:0}
  }),
  tx: IS_DEFAULT_USER ? JOAO_RECOVERED_STATE.tx : [],
  credit: {
    name: CFG.defaultCreditName || (IS_DEFAULT_USER ? 'AMEX' : 'Cartão Principal'),
    used: (CFG.defaultCreditUsed !== undefined ? CFG.defaultCreditUsed : (IS_DEFAULT_USER ? JOAO_RECOVERED_STATE.credit.used : 0)),
    reserved: (CFG.defaultCreditReserved !== undefined ? CFG.defaultCreditReserved : (IS_DEFAULT_USER ? JOAO_RECOVERED_STATE.credit.reserved : 0)),
    tx: IS_DEFAULT_USER ? JOAO_RECOVERED_STATE.credit.tx : []
  },
  credit2: {
    name: CFG.defaultCredit2Name || 'INFINIT',
    used: (CFG.defaultCredit2Used !== undefined ? CFG.defaultCredit2Used : (IS_DEFAULT_USER ? JOAO_RECOVERED_STATE.credit2.used : 0)),
    reserved: (CFG.defaultCredit2Reserved !== undefined ? CFG.defaultCredit2Reserved : (IS_DEFAULT_USER ? JOAO_RECOVERED_STATE.credit2.reserved : 0)),
    tx: IS_DEFAULT_USER ? JOAO_RECOVERED_STATE.credit2.tx : []
  },
  debtors: IS_DEFAULT_USER ? JOAO_RECOVERED_STATE.debtors : [],
  myDebts: IS_DEFAULT_USER ? JOAO_RECOVERED_STATE.myDebts : [],
  routineLog: IS_DEFAULT_USER ? JOAO_RECOVERED_STATE.routineLog : [],
  skills: IS_DEFAULT_USER ? JOAO_RECOVERED_STATE.skills : {estudar:0,treinar:0,trabalhar:0},
  goals: IS_DEFAULT_USER ? JOAO_RECOVERED_STATE.goals : [],
  investments: IS_DEFAULT_USER ? JOAO_RECOVERED_STATE.investments : [],
  dailyStats: IS_DEFAULT_USER ? JOAO_RECOVERED_STATE.dailyStats : {},
  focusSession: {habitId:(IS_DEFAULT_USER ? 'qfp-h1' : 'hab-1'),secondsLeft:1500,running:false},
  lastUpdatedAt: IS_DEFAULT_USER ? (JOAO_RECOVERED_STATE.lastUpdatedAt || '2026-11-27T20:45:00.000Z') : ''
};
var focusTick=null;
var st=load();
const ui={page:'home',privacy:readPrivacyMode(),financePeriod:'7d',accountFlowPeriod:'month',debtsView:(function(){try{return localStorage.getItem(DEBTS_VIEW_KEY)||'debtors';}catch(e){return 'debtors';}})(),ccDebtsTab:'myDebts',ccDebtsExpanded:false,statementFilter:'all',statementSearch:'',balances:{conta:false,vale1:false,vale2:false},credit:false,activeCardSlot:1,creditChartMonth:'',debtors:{},myDebts:{},goals:{},statement:{wallet:false,food:false,credit:false,five:false,goal:false},statementEditor:null};

function getActiveCreditObj(){
  if(!IS_DEFAULT_USER) return st.credit;
  if(!st.credit2 || typeof st.credit2 !== 'object'){
    st.credit2 = { name: 'INFINIT', used: 0, reserved: 0, tx: [] };
  }
  return ui.activeCardSlot === 2 ? st.credit2 : st.credit;
}

function getAllCreditCards(){
  const list = [st.credit || { name: 'Cartão', used: 0, reserved: 0, tx: [] }];
  if(IS_DEFAULT_USER){
    if(!st.credit2 || typeof st.credit2 !== 'object'){
      st.credit2 = { name: 'INFINIT', used: 0, reserved: 0, tx: [] };
    }
    list.push(st.credit2);
  }
  return list;
}
const serverSync={initialized:false,available:false,timer:null,poller:null,pushing:false,lastSnapshot:''};
const SERVER_POLL_ACTIVE_MS=1000;
const SERVER_POLL_BACKGROUND_MS=3000;
const publishSync={busy:false,version:0,updatedAt:'',reason:'',links:{preferred:'',local:'',public:''},notifications:{telegram:'idle',discord:'idle'},lastError:''};
const codeBackupSync={launching:false,poller:null,pollDeadline:0,status:'idle',message:'',startedAt:'',finishedAt:'',lastRunAt:'',branch:'',commit:'',remote:'',changedFiles:0,lastError:'',lastSeenAt:''};

function haptic(type='light'){
  try{
    if(!navigator.vibrate) return;
    if(type==='light') navigator.vibrate(12);
    else if(type==='medium') navigator.vibrate(25);
    else if(type==='success') navigator.vibrate([15, 30, 20]);
    else if(type==='error') navigator.vibrate([35, 40, 35]);
  }catch(e){}
}

function showToast(message, type='ok', duration=3200){
  const container=document.getElementById('toastContainer');
  if(!container) return;
  const t=document.createElement('div');
  t.className=`toast toast-${type}`;
  const icon=type==='error'?'⚠️':type==='warn'?'🔔':'✓';
  t.innerHTML=`<span style="font-size:1rem;line-height:1">${icon}</span><span>${esc(message)}</span>`;
  container.appendChild(t);
  setTimeout(()=>{
    t.classList.add('toast-out');
    setTimeout(()=>t.remove(),260);
  },duration);
}

function evaluateMathExpression(str){
  if(!str) return null;
  const clean=String(str).trim().replace(/,/g,'.');
  if(!/^[\d\s\+\-\*\/\.\(\)]+$/.test(clean)) return null;
  try{
    const tokens=clean.match(/(\d+(?:\.\d+)?|[\+\-\*\/\(\)])/g);
    if(!tokens) return null;
    let pos=0;
    function parsePrimary(){
      const t=tokens[pos++];
      if(t==='('){
        const val=parseAddSub();
        if(tokens[pos++]!==')') throw new Error();
        return val;
      }
      if(t==='-') return -parsePrimary();
      if(t==='+') return parsePrimary();
      const num=parseFloat(t);
      if(isNaN(num)) throw new Error();
      return num;
    }
    function parseMulDiv(){
      let val=parsePrimary();
      while(pos<tokens.length && (tokens[pos]==='*' || tokens[pos]==='/')){
        const op=tokens[pos++];
        const right=parsePrimary();
        if(op==='*') val *= right;
        else{
          if(right===0) throw new Error();
          val /= right;
        }
      }
      return val;
    }
    function parseAddSub(){
      let val=parseMulDiv();
      while(pos<tokens.length && (tokens[pos]==='+' || tokens[pos]==='-')){
        const op=tokens[pos++];
        const right=parseMulDiv();
        if(op==='+') val += right;
        else val -= right;
      }
      return val;
    }
    const result=parseAddSub();
    if(pos<tokens.length) return null;
    return Number.isFinite(result)?result:null;
  }catch(e){
    return null;
  }
}

function triggerConfetti(){
  const canvas=document.getElementById('confettiCanvas');
  if(!canvas) return;
  const ctx=canvas.getContext('2d');
  if(!ctx) return;
  canvas.width=window.innerWidth;
  canvas.height=window.innerHeight;
  canvas.style.display='block';
  const colors=['#ff2a55','#00f5ff','#ff3366','#ffd056','#a78bfa','#ffffff'];
  const particles=[];
  for(let i=0;i<75;i++){
    particles.push({
      x:canvas.width*0.5+(Math.random()-0.5)*120,
      y:canvas.height*0.35+(Math.random()-0.5)*100,
      vx:(Math.random()-0.5)*14,
      vy:(Math.random()-1.2)*15,
      size:Math.random()*8+4,
      color:colors[Math.floor(Math.random()*colors.length)],
      alpha:1,
      decay:Math.random()*0.015+0.012,
      rotation:Math.random()*360,
      rotSpeed:(Math.random()-0.5)*12
    });
  }
  let animId=null;
  function animate(){
    ctx.clearRect(0,0,canvas.width,canvas.height);
    let alive=false;
    for(let p of particles){
      if(p.alpha>0){
        alive=true;
        p.x+=p.vx;
        p.y+=p.vy;
        p.vy+=0.38;
        p.vx*=0.98;
        p.rotation+=p.rotSpeed;
        p.alpha=Math.max(0,p.alpha-p.decay);
        ctx.save();
        ctx.globalAlpha=p.alpha;
        ctx.fillStyle=p.color;
        ctx.translate(p.x,p.y);
        ctx.rotate((p.rotation*Math.PI)/180);
        ctx.fillRect(-p.size/2,-p.size/2,p.size,p.size*0.6);
        ctx.restore();
      }
    }
    if(alive){
      animId=requestAnimationFrame(animate);
    }else{
      cancelAnimationFrame(animId);
      canvas.style.display='none';
      ctx.clearRect(0,0,canvas.width,canvas.height);
    }
  }
  animate();
}

function getUserLevelInfo(){
  const xp=Number(st.xp)||0;
  const streak=Number(st.streak)||0;
  if(xp>=700 || streak>=14){
    return {level:4, name:'Mestre weedverso', icon:'👑'};
  }else if(xp>=300 || streak>=7){
    return {level:3, name:'Implacável', icon:'🔥'};
  }else if(xp>=100 || streak>=3){
    return {level:2, name:'Focado', icon:'⚡'};
  }
  return {level:1, name:'Aspirante', icon:'🌱'};
}

function renderAchievements(){
  const lvl=getUserLevelInfo();
  const badgeEl=document.getElementById('userLevelBadge');
  if(badgeEl){
    badgeEl.innerHTML=`${lvl.icon} Nv. ${lvl.level} · ${safe(lvl.name)}`;
  }
  const achRow=document.getElementById('achievementsRow');
  if(!achRow) return;
  const list=[
    {id:'first_habit', label:'Primeiro Passo', icon:'🎯', unlocked:(st.habits||[]).some(h=>h.done)},
    {id:'streak_3', label:'Streak 3d', icon:'🔥', unlocked:(Number(st.streak)||0)>=3},
    {id:'reserve_ready', label:'Reserva Ativa', icon:'🛡️', unlocked:getAllCreditCards().some(c=>Number(c && c.reserved)>0)},
    {id:'perfect_day', label:'Dia 100%', icon:'👑', unlocked:(st.habits||[]).length>0 && (st.habits||[]).every(h=>h.done)}
  ];
  achRow.innerHTML=list.map(a=>`
    <div class="trophyPill ${a.unlocked?'unlocked':'locked'}" title="${a.unlocked?'Conquista desbloqueada!':'Bloqueado: cumpra o objetivo para liberar'}">
      <span>${a.icon}</span>
      <span>${safe(a.label)}</span>
      <span>${a.unlocked?'✓':'🔒'}</span>
    </div>
  `).join('');
}

function debtorDueTag(d){
  if(d.paid || !d.payDate) return '';
  const todayStr=new Date().toISOString().slice(0,10);
  const d1=new Date(todayStr), d2=new Date(d.payDate);
  const diff=Math.round((d2 - d1)/(1000*60*60*24));
  if(diff < 0) return `<span class="tag danger" style="background:rgba(255,95,112,.18);color:#ff7d8d;border-color:rgba(255,95,112,.4);">🚨 Atrasado ${Math.abs(diff)}d</span>`;
  if(diff === 0) return `<span class="tag warn" style="background:rgba(255,184,0,.18);color:#ffd056;border-color:rgba(255,184,0,.4);">🔔 Vence hoje!</span>`;
  if(diff <= 3) return `<span class="tag warn" style="background:rgba(255,184,0,.15);color:#ffd056;border-color:rgba(255,184,0,.35);">⚠️ Vence em ${diff}d</span>`;
  return `<span class="tag month" style="color:#9fb3a8;">⏳ Vence em ${diff}d</span>`;
}

function openZenMode(){
  const overlay=document.getElementById('zenFocusOverlay');
  if(!overlay) return;
  overlay.style.display='flex';
  overlay.setAttribute('aria-hidden','false');
  updateZenDisplay();
  if(!st.focusSession.running){
    startFocusSession();
  }
}
function closeZenMode(){
  const overlay=document.getElementById('zenFocusOverlay');
  if(!overlay) return;
  overlay.style.display='none';
  overlay.setAttribute('aria-hidden','true');
}
function updateZenDisplay(){
  const overlay=document.getElementById('zenFocusOverlay');
  if(!overlay || overlay.style.display==='none') return;
  const sec=Math.max(0,parseInt(st.focusSession.secondsLeft||0,10));
  const mm=String(Math.floor(sec/60)).padStart(2,'0');
  const ss=String(sec%60).padStart(2,'0');
  const clock=document.getElementById('zenTimerDisplay');
  if(clock) clock.textContent=`${mm}:${ss}`;
  const habit=(st.habits||[]).find(h=>h.id===st.focusSession.habitId);
  const title=document.getElementById('zenHabitTitle');
  if(title) title.textContent=habit?habit.name:'Foco Total';
  const status=document.getElementById('zenStatusLabel');
  if(status) status.textContent=st.focusSession.running?'⚡ Foco Ativo':'⏸ Pausado';
  const pauseBtn=document.getElementById('zenPauseBtn');
  if(pauseBtn) pauseBtn.textContent=st.focusSession.running?'Pausar':'Continuar';
}

function setupPullToRefresh(){
  const indicator=document.getElementById('pullIndicator');
  if(!indicator) return;
  let startY=0;
  let pulling=false;
  let dist=0;
  const threshold=70;
  window.addEventListener('touchstart',e=>{
    if(window.scrollY<=0 && e.touches.length===1){
      startY=e.touches[0].clientY;
      pulling=true;
      dist=0;
    }else{
      pulling=false;
    }
  },{passive:true});
  window.addEventListener('touchmove',e=>{
    if(!pulling) return;
    const y=e.touches[0].clientY;
    dist=y-startY;
    if(dist>15 && window.scrollY<=0){
      indicator.style.display='flex';
      const translateY=Math.min(dist*0.42, 55);
      indicator.style.transform=`translateY(${translateY}px)`;
      if(dist>=threshold){
        indicator.textContent='↑ Solte para sincronizar';
        indicator.classList.add('ready');
      }else{
        indicator.textContent='↓ Puxe para sincronizar';
        indicator.classList.remove('ready');
      }
    }else{
      indicator.style.display='none';
    }
  },{passive:true});
  window.addEventListener('touchend',()=>{
    if(!pulling) return;
    pulling=false;
    if(dist>=threshold){
      indicator.textContent='🔄 Sincronizando...';
      indicator.style.transform='translateY(50px)';
      const doneSync=()=>{
        setTimeout(()=>{
          indicator.style.display='none';
          indicator.style.transform='';
          showToast('✓ Sincronizado!','ok');
        },550);
      };
      if(typeof GIST_SYNC!=='undefined' && GIST_SYNC.hasToken()){
        GIST_SYNC.pull(true).finally(doneSync);
      }else if(API_BASE){
        pullServerState().finally(doneSync);
      }else{
        doneSync();
      }
    }else{
      indicator.style.display='none';
      indicator.style.transform='';
    }
    dist=0;
  });
}


function mergeStates(local, remote){
  if (!remote || typeof remote !== 'object') return local || normalizeLoadedState(DEF);
  if (!local || typeof local !== 'object') return remote;

  const localHasData = hasMeaningfulData(local) || (Array.isArray(local.tx) && local.tx.length > 0) || (local.credit && Array.isArray(local.credit.tx) && local.credit.tx.length > 0) || (local.credit2 && Array.isArray(local.credit2.tx) && local.credit2.tx.length > 0) || (Array.isArray(local.debtors) && local.debtors.length > 0) || (Array.isArray(local.myDebts) && local.myDebts.length > 0) || (Array.isArray(local.goals) && local.goals.length > 0);
  const remoteHasData = hasMeaningfulData(remote) || (Array.isArray(remote.tx) && remote.tx.length > 0) || (remote.credit && Array.isArray(remote.credit.tx) && remote.credit.tx.length > 0) || (remote.credit2 && Array.isArray(remote.credit2.tx) && remote.credit2.tx.length > 0) || (Array.isArray(remote.debtors) && remote.debtors.length > 0) || (Array.isArray(remote.myDebts) && remote.myDebts.length > 0) || (Array.isArray(remote.goals) && remote.goals.length > 0);

  // Protecao contra sobrescrita por Gist remoto vazio:
  // Se o dispositivo local ja possui dados inseridos e o remoto esta vazio, nunca apaga os dados locais
  if (localHasData && !remoteHasData) {
    return local;
  }
  if (!localHasData && remoteHasData) {
    return normalizeLoadedState(remote);
  }

  const localTime = new Date(local.lastUpdatedAt || 0).getTime() || 0;
  const remoteTime = new Date(remote.lastUpdatedAt || 0).getTime() || 0;
  const primary = (localTime >= remoteTime || !remoteTime || !remoteHasData) ? local : remote;
  const secondary = primary === local ? remote : local;

  // Unifica SEMPRE transações por ID para que novas transações registradas em qualquer aparelho
  // nunca sejam descartadas por um snapshot defasado
  const txMap = new Map();
  (secondary.tx || []).forEach(t => { if (t && t.id) txMap.set(t.id, t); });
  (primary.tx || []).forEach(t => { if (t && t.id) txMap.set(t.id, t); });
  const mergedTx = Array.from(txMap.values()).sort((a,b) => new Date(b.at || 0) - new Date(a.at || 0));

  const cTxMap = new Map();
  ((secondary.credit && secondary.credit.tx) || []).forEach(t => { if (t && t.id) cTxMap.set(t.id, t); });
  ((primary.credit && primary.credit.tx) || []).forEach(t => { if (t && t.id) cTxMap.set(t.id, t); });
  const mergedCreditTx = Array.from(cTxMap.values()).sort((a,b) => new Date(b.at || 0) - new Date(a.at || 0));

  const c2TxMap = new Map();
  ((secondary.credit2 && secondary.credit2.tx) || []).forEach(t => { if (t && t.id) c2TxMap.set(t.id, t); });
  ((primary.credit2 && primary.credit2.tx) || []).forEach(t => { if (t && t.id) c2TxMap.set(t.id, t); });
  const mergedCredit2Tx = Array.from(c2TxMap.values()).sort((a,b) => new Date(b.at || 0) - new Date(a.at || 0));

  // Merge inteligente de devedores (preserva pagamentos únicos e maior progresso)
  const debtorMap = new Map();
  (secondary.debtors || []).forEach(d => { if (d && d.id) debtorMap.set(d.id, JSON.parse(JSON.stringify(d))); });
  (primary.debtors || []).forEach(d => {
    if (!d || !d.id) return;
    if (!debtorMap.has(d.id)) {
      debtorMap.set(d.id, JSON.parse(JSON.stringify(d)));
    } else {
      const existing = debtorMap.get(d.id);
      const payMap = new Map();
      (existing.payments || []).forEach(p => { if (p && p.id) payMap.set(p.id, p); });
      (d.payments || []).forEach(p => { if (p && p.id) payMap.set(p.id, p); });
      const mergedPayments = Array.from(payMap.values());
      const maxPaid = Math.max(existing.installmentsPaid || 0, d.installmentsPaid || 0, mergedPayments.length);
      const isPaid = (existing.paid && existing.paidAt) ? existing : (d.paid && d.paidAt ? d : (maxPaid >= (d.installments || existing.installments || 1)));
      debtorMap.set(d.id, Object.assign({}, existing, d, {
        payments: mergedPayments,
        installmentsPaid: maxPaid,
        paid: Boolean(isPaid.paid !== undefined ? isPaid.paid : isPaid)
      }));
    }
  });
  const mergedDebtors = Array.from(debtorMap.values());

  // Merge inteligente de minhas dívidas (preserva pagamentos e parcelas)
  const debtMap = new Map();
  (secondary.myDebts || []).forEach(d => { if (d && d.id) debtMap.set(d.id, JSON.parse(JSON.stringify(d))); });
  (primary.myDebts || []).forEach(d => {
    if (!d || !d.id) return;
    if (!debtMap.has(d.id)) {
      debtMap.set(d.id, JSON.parse(JSON.stringify(d)));
    } else {
      const existing = debtMap.get(d.id);
      const payMap = new Map();
      (existing.payments || []).forEach(p => { if (p && p.id) payMap.set(p.id, p); });
      (d.payments || []).forEach(p => { if (p && p.id) payMap.set(p.id, p); });
      const mergedPayments = Array.from(payMap.values());
      const maxPaid = Math.max(existing.installmentsPaid || 0, d.installmentsPaid || 0, mergedPayments.length);
      const isPaid = (existing.paid && existing.paidAt) ? existing : (d.paid && d.paidAt ? d : (maxPaid >= (d.installments || existing.installments || 1)));
      debtMap.set(d.id, Object.assign({}, existing, d, {
        payments: mergedPayments,
        installmentsPaid: maxPaid,
        paid: Boolean(isPaid.paid !== undefined ? isPaid.paid : isPaid)
      }));
    }
  });
  const mergedMyDebts = Array.from(debtMap.values());

  const habitMap = new Map();
  (secondary.habits || []).forEach(h => { if (h && h.id) habitMap.set(h.id, h); });
  (primary.habits || []).forEach(h => { if (h && h.id) habitMap.set(h.id, h); });
  const mergedHabits = Array.from(habitMap.values());

  const goalMap = new Map();
  (secondary.goals || []).forEach(g => { if (g && g.id) goalMap.set(g.id, g); });
  (primary.goals || []).forEach(g => { if (g && g.id) goalMap.set(g.id, g); });
  const mergedGoals = Array.from(goalMap.values());
  const maxTimestamp = Math.max(localTime, remoteTime);
  const resolvedInvestments = (primary.investments && typeof primary.investments === 'object' && !Array.isArray(primary.investments))
    ? JSON.parse(JSON.stringify(primary.investments))
    : ((secondary.investments && typeof secondary.investments === 'object' && !Array.isArray(secondary.investments))
        ? JSON.parse(JSON.stringify(secondary.investments))
        : (primary.investments || secondary.investments || { total: 0, history: [] }));

  return Object.assign({}, secondary, primary, {
    balances: JSON.parse(JSON.stringify(primary.balances || local.balances || remote.balances || {})),
    credit: Object.assign({}, secondary.credit, primary.credit, {
      name: (primary.credit && primary.credit.name) || (local.credit && local.credit.name) || (remote.credit && remote.credit.name),
      used: (primary.credit && primary.credit.used !== undefined) ? primary.credit.used : (local.credit ? local.credit.used : 0),
      reserved: (primary.credit && primary.credit.reserved !== undefined) ? primary.credit.reserved : (local.credit ? local.credit.reserved : 0),
      tx: mergedCreditTx
    }),
    credit2: Object.assign({}, DEF.credit2, secondary.credit2, primary.credit2, {
      name: (function(){
        const raw = (primary.credit2 && primary.credit2.name) || (local.credit2 && local.credit2.name) || (remote.credit2 && remote.credit2.name) || 'INFINIT';
        return raw === 'Cartão 2' ? 'INFINIT' : raw;
      })(),
      used: (primary.credit2 && primary.credit2.used !== undefined) ? primary.credit2.used : (local.credit2 && local.credit2.used !== undefined ? local.credit2.used : (remote.credit2 && remote.credit2.used !== undefined ? remote.credit2.used : 0)),
      reserved: (primary.credit2 && primary.credit2.reserved !== undefined) ? primary.credit2.reserved : (local.credit2 && local.credit2.reserved !== undefined ? local.credit2.reserved : (remote.credit2 && remote.credit2.reserved !== undefined ? remote.credit2.reserved : 0)),
      tx: mergedCredit2Tx
    }),
    investments: resolvedInvestments,
    tx: mergedTx,
    debtors: mergedDebtors,
    myDebts: mergedMyDebts,
    habits: mergedHabits,
    goals: mergedGoals,
    lastUpdatedAt: maxTimestamp > 0 ? new Date(maxTimestamp).toISOString() : new Date().toISOString()
  });
}

const GIST_SYNC={
  defaultGistId: DEFAULT_GIST_ID,
  gistKey: GIST_KEY,
  tokenKey: TOKEN_KEY,
  pushTimer:null,
  busy:false,
  pendingPush:false,
  lastLocalEditAt:0,
  statusText:'',
  markLocalEdit:function(){
    this.lastLocalEditAt=Date.now();
    this.pendingPush=true;
  },
  getGistId:function(){
    try{
      return (localStorage.getItem(this.gistKey) || this.defaultGistId || '').trim();
    }catch(e){
      return this.defaultGistId || '';
    }
  },
  setGistId:function(val){
    try{
      if(val) localStorage.setItem(this.gistKey,val.trim());
      else localStorage.removeItem(this.gistKey);
    }catch(e){}
  },
  getToken:function(){
    try{return (localStorage.getItem(this.tokenKey)||'').trim();}catch(e){return '';}
  },
  setToken:function(val){
    try{
      if(val) localStorage.setItem(this.tokenKey,val.trim());
      else localStorage.removeItem(this.tokenKey);
    }catch(e){}
  },
  hasToken:function(){
    return Boolean(this.getToken() && this.getGistId());
  },
  pull:async function(quiet){
    const token=this.getToken();
    const gistId=this.getGistId();
    if(!gistId){
      if(!quiet) this.handleClick();
      return false;
    }
    if(this.pendingPush || this.pushTimer){
      if(this.hasToken() && !this.busy){
        if(this.pushTimer){ clearTimeout(this.pushTimer); this.pushTimer=null; }
        await this.push();
      }
      return true;
    }
    if(this.busy) return false;
    this.busy=true;
    const pullStartedAt=Date.now();
    if(token) this.updateStatus('☁️ Sincronizando com GitHub...','running');
    try{
      const headers={'Accept':'application/vnd.github+json'};
      if(token) headers['Authorization']='token '+token;
      const resp=await fetch('https://api.github.com/gists/'+gistId,{headers:headers,cache:'no-store'});
      if(!resp.ok){
        if(token && resp.status===401) throw new Error('Token inválido');
        return false;
      }
      const data=await resp.json();
      const fileInfo=data.files && data.files[GIST_STATE_FILE];
      let rawContent = (fileInfo && fileInfo.content) ? fileInfo.content : '';
      if(fileInfo && fileInfo.truncated && fileInfo.raw_url){
        try{
          const rawResp = await fetch(fileInfo.raw_url, {headers:headers,cache:'no-store'});
          if(rawResp.ok) rawContent = await rawResp.text();
        }catch(eTrun){}
      }

      if(this.pendingPush || this.pushTimer || this.lastLocalEditAt > pullStartedAt){
        return false;
      }

      const localHasData = hasMeaningfulData(st) || (st && Array.isArray(st.tx) && st.tx.length > 0);

      if(!rawContent || !rawContent.trim()){
        if(localHasData && token && this.hasToken()){
          this.pendingPush=true;
          this.schedulePush();
          this.updateStatus('☁️ Git: Remoto vazio, dados locais preservados','ok');
        }
        return false;
      }

      let parsed;
      try{
        parsed=JSON.parse(rawContent);
      }catch(errP){
        console.warn('JSON inválido no Gist:', errP);
        return false;
      }

      if(parsed && typeof parsed==='object'){
        const remoteHasData = hasMeaningfulData(parsed) || (Array.isArray(parsed.tx) && parsed.tx.length > 0);
        if(localHasData && !remoteHasData){
          if(token && this.hasToken()){
            this.pendingPush=true;
            this.schedulePush();
          }
          const hora=new Date().toLocaleTimeString('pt-BR',{hour:'2-digit',minute:'2-digit'});
          this.updateStatus('☁️ Git Seguro: Dados locais preservados '+hora,'ok');
          return true;
        }

        const normRemote = normalizeLoadedState(parsed);
        const localTime = new Date((st && st.lastUpdatedAt) || 0).getTime() || 0;
        const remoteTime = new Date(normRemote.lastUpdatedAt || 0).getTime() || 0;

        // Ignora revisoes corrompidas pre-v50 no Gist (377.08 / 4293.37 de 13:12Z)
        const isPreV50CorruptedRemote = IS_DEFAULT_USER && remoteTime > 0 && remoteTime <= new Date('2026-11-27T13:15:00.000Z').getTime() && normRemote.balances && normRemote.balances.conta && Number(normRemote.balances.conta.amount) === 377.08 && normRemote.credit && Number(normRemote.credit.used) === 4293.37;
        if(isPreV50CorruptedRemote && localHasData){
          if(token && this.hasToken()){
            this.pendingPush=true;
            this.schedulePush(250);
          }
          return true;
        }

        if(localHasData){
          saveSecuritySnapshot('before_gist_pull', snapshotState());
        }

        st = mergeStates(st, normRemote);
        rotateDay();
        writeStoredState(JSON.stringify(st));
        renderAll();
        if(token && this.hasToken() && localTime > remoteTime){
          this.pendingPush=true;
          this.schedulePush();
        }
        const hora=new Date().toLocaleTimeString('pt-BR',{hour:'2-digit',minute:'2-digit'});
        this.updateStatus('☁️ Git Sincronizado '+hora,'ok');
        if(!quiet && token) showToast('☁️ Sincronização concluída! Dados atualizados do GitHub.','ok');
        return true;
      }
    }catch(err){
      console.warn('Gist pull err:',err);
      if(token){
        this.updateStatus('☁️ Git: '+(err.message||'Falha ao sincronizar'),'error');
        if(!quiet) showToast('⚠️ Erro ao sincronizar com GitHub: '+(err.message||'Falha de rede'),'error');
      }
    }finally{
      this.busy=false;
      if(this.pendingPush && this.hasToken()){
        this.schedulePush(250);
      }
    }
    return false;
  },
  push:async function(opts){
    const token=this.getToken();
    const gistId=this.getGistId();
    if(!token||!gistId) return;
    if(this.busy){
      this.pendingPush=true;
      this.schedulePush(400);
      return;
    }
    this.busy=true;
    this.pendingPush=false;
    const pushStartedAt=Date.now();
    this.updateStatus('☁️ Enviando ao GitHub...','running');
    try{
      const payload={
        files:{
          [GIST_STATE_FILE]:{
            content:JSON.stringify(st,null,2)
          }
        }
      };
      const bodyStr=JSON.stringify(payload);
      const fetchOpts={
        method:'PATCH',
        headers:{
          'Authorization':'token '+token,
          'Accept':'application/vnd.github+json',
          'Content-Type':'application/json'
        },
        body:bodyStr
      };
      if(opts && opts.keepalive && bodyStr.length < 60000){
        fetchOpts.keepalive=true;
      }
      const resp=await fetch('https://api.github.com/gists/'+gistId,fetchOpts);
      if(!resp.ok){
        this.pendingPush=true;
        throw new Error('HTTP '+resp.status);
      }
      const hora=new Date().toLocaleTimeString('pt-BR',{hour:'2-digit',minute:'2-digit'});
      this.updateStatus('☁️ Git Atualizado '+hora,'ok');
    }catch(err){
      console.warn('Gist push err:',err);
      this.updateStatus('☁️ Git: Falha ao enviar','error');
    }finally{
      this.busy=false;
      if(this.pendingPush || this.lastLocalEditAt > pushStartedAt){
        this.pendingPush=true;
        this.schedulePush(400);
      }
    }
  },
  schedulePush:function(delayMs){
    if(typeof serverSync!=='undefined' && serverSync && serverSync.available) return;
    if(!this.hasToken()) return;
    if(this.pushTimer) clearTimeout(this.pushTimer);
    const wait = typeof delayMs === 'number' ? delayMs : 900;
    this.pushTimer=setTimeout(()=>{
      this.pushTimer=null;
      this.push();
    },wait);
  },
  updateStatus:function(text,tone){
    this.statusText=text;
    if(el.codeBackupStatus){
      el.codeBackupStatus.textContent=text;
      el.codeBackupStatus.dataset.tone=tone||'ok';
    }
    if(el.saveCodeBtn){
      el.saveCodeBtn.disabled=false;
      el.saveCodeBtn.style.opacity='1';
      el.saveCodeBtn.textContent=this.hasToken()?'☁️ Nuvem Git':'☁️ Conectar Git';
    }
  },
  handleClick:function(){
    if(!this.hasToken()){
      const currentToken=this.getToken();
      const tokenPrompt=prompt('Cole seu Token do GitHub (Personal Access Token com permissão gist) para sincronizar com seu iPhone e Alexa:', currentToken);
      if(tokenPrompt && tokenPrompt.trim()){
        this.setToken(tokenPrompt.trim());
        if(!localStorage.getItem(this.gistKey)){
          this.setGistId(this.defaultGistId);
        }
        this.updateStatus('☁️ Nuvem Git','ok');
        this.pull(false);
      }
    }else{
      const opt=confirm('Sincronizar agora com o GitHub?\n\n(Dica: Para desconectar ou trocar token/gist, clique em Cancelar)');
      if(opt){
        this.pull(false);
      }else{
        if(confirm('Deseja desconectar a sincronização do GitHub deste aparelho?')){
          this.setToken('');
          this.setGistId('');
          this.updateStatus('☁️ Conectar Git','idle');
          showToast('Sincronização desconectada deste aparelho.','ok');
        }
      }
    }
  }
};

const $=s=>document.querySelector(s);
const el={
  app:$('#appName'),appRefreshBtn:$('#appRefreshBtn'),privacyToggleBtn:$('#privacyToggleBtn'),saveCodeBtn:$('#saveCodeBtn'),saveAllBtn:$('#saveAllBtn'),openShareLinkBtn:$('#openShareLinkBtn'),saveStatus:$('#saveStatus'),saveStamp:$('#saveStamp'),saveChannels:$('#saveChannels'),codeBackupStatus:$('#codeBackupStatus'),logoutBtn:$('#logoutBtn'),homePage:$('#homePage'),routinePage:$('#routinePage'),creditPage:$('#creditPage'),investPage:$('#investPage'),heroInvested:$('#heroInvested'),heroInvestBox:$('#heroInvestBox'),investTotalDisplay:$('#investTotalDisplay'),investHistoryList:$('#investHistoryList'),debtsPage:$('#debtsPage'),goalsPage:$('#goalsPage'),statementPage:$('#statementPage'),navBtns:document.querySelectorAll('[data-page]'),
  focusPill:$('#focusPill'),heroTitle:$('#heroTitle'),heroDesc:$('#heroDesc'),heroBalance:$('#heroBalance'),heroRisk:$('#heroRisk'),heroDebt:$('#heroDebt'),quickActions:$('#quickActions'),
  financeChartFilters:$('#financeChartFilters'),accountFlowFilters:$('#accountFlowFilters'),accountFlowPeriodLabel:$('#accountFlowPeriodLabel'),
  hForm:$('#habitForm'),hName:$('#hName'),hGoal:$('#hGoal'),hDate:$('#hDate'),focusHabitSelect:$('#focusHabitSelect'),focusMinutesInput:$('#focusMinutesInput'),focusStartBtn:$('#focusStartBtn'),focusPauseBtn:$('#focusPauseBtn'),focusResetBtn:$('#focusResetBtn'),focusClock:$('#focusClock'),focusStatus:$('#focusStatus'),hList:$('#habitList'),mot:$('#motivation'),routineDateInfo:$('#routineDateInfo'),routineLog:$('#routineLog'),routineChart:$('#routineChart'),
  fGrid:$('#finGrid'),hist:$('#history'),foodStmt:$('#foodStmt'),accountFlowChart:$('#accountFlowChart'),accountFlowLegend:$('#accountFlowLegend'),accountFlowTotal:$('#accountFlowTotal'),
  ccEditBtn:$('#ccEditBtn'),ccMeta:$('#ccMeta'),ccMetaSummary:$('#ccMetaSummary'),ccMetaHint:$('#ccMetaHint'),ccName:$('#ccName'),ccValue:$('#ccValue'),ccDesc:$('#ccDesc'),
  ccDualCardDock:$('#ccDualCardDock'),ccTotalUsedBoth:$('#ccTotalUsedBoth'),ccTotalReservedBoth:$('#ccTotalReservedBoth'),ccTotalUncoveredBoth:$('#ccTotalUncoveredBoth'),ccSlot1Btn:$('#ccSlot1Btn'),ccSlot2Btn:$('#ccSlot2Btn'),ccSlot1Name:$('#ccSlot1Name'),ccSlot2Name:$('#ccSlot2Name'),ccSlot1Used:$('#ccSlot1Used'),ccSlot2Used:$('#ccSlot2Used'),ccSlot1Reserved:$('#ccSlot1Reserved'),ccSlot2Reserved:$('#ccSlot2Reserved'),ccSlot1Dot:$('#ccSlot1Dot'),ccSlot2Dot:$('#ccSlot2Dot'),
  ccDebtsAnatomyBox:$('#ccDebtsAnatomyBox'),ccDebtsMiniSummary:$('#ccDebtsMiniSummary'),ccDebtsQuickAddBtn:$('#ccDebtsQuickAddBtn'),ccDebtsSegmentBar:$('#ccDebtsSegmentBar'),ccDebtsTabMy:$('#ccDebtsTabMy'),ccDebtsTabDebtors:$('#ccDebtsTabDebtors'),ccDebtsMyBadge:$('#ccDebtsMyBadge'),ccDebtsDebtorsBadge:$('#ccDebtsDebtorsBadge'),ccDebtsCompactList:$('#ccDebtsCompactList'),
  ccExpense:$('#ccExpense'),ccPay:$('#ccPay'),ccClear:$('#ccClear'),ccUsed:$('#ccUsed'),ccUncovered:$('#ccUncovered'),ccReserved:$('#ccReserved'),ccReserveValue:$('#ccReserveValue'),ccReserveIn:$('#ccReserveIn'),ccReserveOut:$('#ccReserveOut'),ccDefaultReserveValue:$('#ccDefaultReserveValue'),ccDefaultReserveIn:$('#ccDefaultReserveIn'),ccDefaultReserveOut:$('#ccDefaultReserveOut'),ccQuickActionsSection:$('#ccQuickActionsSection'),ccReserveStandardLayout:$('#ccReserveStandardLayout'),ccReserveDefaultLayout:$('#ccReserveDefaultLayout'),ccReserveCurrentAmount:$('#ccReserveCurrentAmount'),ccTransferToContaBtn:$('#ccTransferToContaBtn'),ccBar:$('#ccBar'),ccHistory:$('#ccHistory'),ccDescChart:$('#ccDescChart'),ccDescLegend:$('#ccDescLegend'),ccDescTotal:$('#ccDescTotal'),ccChartMonth:$('#ccChartMonth'),ccChartMonthTag:$('#ccChartMonthTag'),ccChartPrev:$('#ccChartPrev'),ccChartNext:$('#ccChartNext'),ccChartReset:$('#ccChartReset'),financeChart:$('#financeChart'),
  debForm:$('#debForm'),debName:$('#debName'),debAmount:$('#debAmount'),debInstallments:$('#debInstallments'),debInstallmentPreview:$('#debInstallmentPreview'),debNote:$('#debNote'),debPayDate:$('#debPayDate'),debList:$('#debList'),last5Stmt:$('#last5Stmt'),
  mdForm:$('#mdForm'),mdName:$('#mdName'),mdAmount:$('#mdAmount'),mdInstallments:$('#mdInstallments'),mdInstallmentPreview:$('#mdInstallmentPreview'),mdNote:$('#mdNote'),mdPayDate:$('#mdPayDate'),myDebtList:$('#myDebtList'),mdSummaryLine:$('#mdSummaryLine'),mdProgress:$('#mdProgress'),mdWeek:$('#mdWeek'),mdOpenFormBtn:$('#mdOpenFormBtn'),
  goalForm:$('#goalForm'),goalName:$('#goalName'),goalTarget:$('#goalTarget'),goalActiveCount:$('#goalActiveCount'),goalWeekYield:$('#goalWeekYield'),goalList:$('#goalList'),goalStmt:$('#goalStmt'),goalsTotalSavedBox:$('#goalsTotalSavedBox'),
  sPercent:$('#sPercent'),sHabits:$('#sHabits'),sSpent:$('#sSpent'),sCard:$('#sCard'),sDebt:$('#sDebt'),sGoals:$('#sGoals'),sStatus:$('#sStatus'),sMsg:$('#sMsg'),
  homeMissionsCard:$('#homeMissionsCard'),homeHabitList:$('#homeHabitList'),homeAddHabitBtn:$('#homeAddHabitBtn'),
  virtualCreditCard:$('#virtualCreditCard'),ccCardCoverageStatus:$('#ccCardCoverageStatus'),ccCardUsed:$('#ccUsed'),ccCardName:$('#ccCardName'),ccCardReserved:$('#ccReserved'),ccQuickChips:$('#ccQuickChips'),
  debtsSegmentBar:$('#debtsSegmentBar'),debtsMyDebtsView:$('#debtsMyDebtsView'),debtsDebtorsView:$('#debtsDebtorsView'),debtsPageTotalBox:$('#debtsPageTotalBox'),debtsPageCountBox:$('#debtsPageCountBox'),debtsPageDebForm:$('#debForm'),debPageName:$('#debName'),debPageAmount:$('#debAmount'),debPageInstallments:$('#debInstallments'),debPageNote:$('#debNote'),debPagePayDate:$('#debPayDate'),debtsPageDebList:$('#debList'),
  unifiedStatementCard:$('#unifiedStatementCard'),copyStatementBtn:$('#copyStatementBtn'),statementSearchInput:$('#statementSearchInput'),statementFeedFilters:$('#statementFeedFilters'),unifiedStatementFeed:$('#unifiedStatementFeed')
};

const quickAddSheet={
  overlay:null,form:null,valInput:null,noteInput:null,tabBtns:null,accBtns:null,accField:null,cardBtns:null,cardField:null,
  currentTab:'out',currentAcc:'conta',currentCardSlot:1,
  init:function(){
    this.overlay=$('#quickAddOverlay');
    this.form=$('#quickAddForm');
    this.valInput=$('#quickAddValue');
    this.noteInput=$('#quickAddNote');
    this.tabBtns=document.querySelectorAll('#quickAddTabs .sheetTab');
    this.accBtns=document.querySelectorAll('#quickAddAccountPills .sheetPill');
    this.accField=$('#quickAddAccountField');
    this.cardBtns=document.querySelectorAll('#quickAddCardPills .sheetPill');
    this.cardField=$('#quickAddCardField');

    const closeBtn=$('#closeQuickAddBtn');
    if(closeBtn) closeBtn.addEventListener('click',()=>this.close());
    if(this.overlay){
      this.overlay.addEventListener('click',e=>{
        if(e.target===this.overlay) this.close();
      });
    }
    if(this.tabBtns){
      this.tabBtns.forEach(btn=>{
        btn.addEventListener('click',()=>{
          this.currentTab=btn.dataset.tab;
          this.updateTabUI();
          haptic('light');
        });
      });
    }
    if(this.accBtns){
      this.accBtns.forEach(btn=>{
        btn.addEventListener('click',()=>{
          this.currentAcc=btn.dataset.acc;
          this.accBtns.forEach(b=>b.classList.toggle('active',b===btn));
          haptic('light');
        });
      });
    }
    if(this.cardBtns){
      this.cardBtns.forEach(btn=>{
        btn.addEventListener('click',()=>{
          this.currentCardSlot=Number(btn.dataset.cardSlot)||1;
          this.cardBtns.forEach(b=>b.classList.toggle('active',b===btn));
          haptic('light');
        });
      });
    }
    const chipContainer=$('#quickCategoryChips');
    if(chipContainer){
      chipContainer.addEventListener('click',e=>{
        const chip=e.target.closest('[data-tag]');
        if(!chip) return;
        if(this.noteInput) this.noteInput.value=chip.dataset.tag;
        haptic('light');
      });
    }
    const preview=$('#quickCalcPreview');
    if(this.valInput){
      this.valInput.addEventListener('input',()=>{
        const v=(this.valInput.value||'').trim();
        if(/[\+\-\*\/]/.test(v)){
          const res=evaluateMathExpression(v);
          if(res!==null && res>=0 && preview){
            preview.style.display='block';
            preview.textContent='= '+money(res);
          }else if(preview){
            preview.style.display='none';
          }
        }else if(preview){
          preview.style.display='none';
        }
      });
    }
    const fab=$('#fabQuickAddBtn');
    if(fab && !fab._bound){
      fab._bound=true;
      fab.addEventListener('click',()=>this.open('out'));
    }
    if(this.form){
      this.form.addEventListener('submit',e=>{
        e.preventDefault();
        let val=evaluateMathExpression(this.valInput.value);
        if(val===null || !Number.isFinite(val) || val<=0){
          const raw=parseFloat((this.valInput.value||'').replace(',','.'));
          val=Number.isFinite(raw)?Math.abs(raw):0;
        }
        if(val<=0){
          showToast('Informe um valor maior que zero.','warn');
          return;
        }
        const note=txt(this.noteInput.value,42);
        const tab=this.currentTab;
        const acc=this.currentAcc||'conta';

        if(tab==='out'){
          move(acc,'out',val,note||'Gasto rápido');
          showToast('✓ Saída de '+money(val)+' salva!','ok');
        }else if(tab==='in'){
          move(acc,'in',val,note||'Entrada');
          showToast('✓ Entrada de '+money(val)+' salva!','ok');
        }else if(tab==='card'){
          const targetCard=(IS_DEFAULT_USER && this.currentCardSlot===2)?(st.credit2||(st.credit2={name:'INFINIT',used:0,reserved:0,tx:[]})):st.credit;
          targetCard.used=(Number(targetCard.used)||0)+val;
          const meta=categoryMeta(note,'Sem categoria');
          targetCard.tx=targetCard.tx||[];
          targetCard.tx.unshift({
            id:id(),
            type:'expense',
            value:val,
            desc:note||'Gasto no cartão',
            category:meta.label,
            categoryKey:meta.key,
            at:new Date().toISOString()
          });
          haptic('medium');
          save(true);
          renderCredit();
          renderSummary();
          showToast('✓ Gasto de '+money(val)+' salvo em '+(targetCard.name||'cartão')+'!','ok');
        }
        this.close();
      });
    }
  },
  open:function(tab='out'){
    this.currentTab=tab;
    if(IS_DEFAULT_USER){
      this.currentCardSlot=ui.activeCardSlot===2?2:1;
      const p1=$('#quickCardSlot1Pill');
      const p2=$('#quickCardSlot2Pill');
      if(p1) p1.textContent='💳 '+((st.credit && st.credit.name)||'AMEX');
      if(p2) p2.textContent='💳 '+((st.credit2 && st.credit2.name)||'INFINIT');
      if(this.cardBtns){
        this.cardBtns.forEach(b=>b.classList.toggle('active',Number(b.dataset.cardSlot)===this.currentCardSlot));
      }
    }
    this.updateTabUI();
    const preview=$('#quickCalcPreview');
    if(preview) preview.style.display='none';
    if(this.overlay){
      this.overlay.classList.add('open');
      this.overlay.setAttribute('aria-hidden','false');
    }
    setTimeout(()=>{
      if(this.valInput){
        this.valInput.value='';
        this.valInput.focus();
      }
      if(this.noteInput) this.noteInput.value='';
    },80);
  },
  close:function(){
    const preview=$('#quickCalcPreview');
    if(preview) preview.style.display='none';
    if(this.overlay){
      this.overlay.classList.remove('open');
      this.overlay.setAttribute('aria-hidden','true');
    }
    if(this.valInput) this.valInput.blur();
    try{
      if(window.location.hash.includes('quick')){
        history.replaceState(null, '', window.location.pathname + window.location.search);
      }
    }catch(e){}
  },
  updateTabUI:function(){
    if(this.tabBtns){
      this.tabBtns.forEach(btn=>{
        btn.classList.toggle('active',btn.dataset.tab===this.currentTab);
      });
    }
    if(this.accField){
      this.accField.style.display=this.currentTab==='card'?'none':'grid';
    }
    if(this.cardField){
      this.cardField.style.display=(IS_DEFAULT_USER && this.currentTab==='card')?'grid':'none';
    }
  }
};

function loginLocation(){
  return IS_REMOTE_APP ? '/login' : `${API_BASE}/login`;
}

// AUTH_KEY declared in header
// VALID_USER_HASH declared in header
// VALID_PASS_HASH declared in header

async function sha256Hex(str) {
  if (typeof crypto !== 'undefined' && crypto.subtle) {
    const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(str));
    return Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, '0')).join('');
  }
  return str;
}

function isUserAuthenticated() {
  try {
    return localStorage.getItem(AUTH_KEY) === 'authenticated' || sessionStorage.getItem(AUTH_KEY) === 'authenticated';
  } catch(e) {
    return false;
  }
}

let loginAttempts = 0;
let lockoutUntil = 0;

async function handleLoginSubmit(e) {
  if (e) e.preventDefault();
  const now = Date.now();
  const msgEl = document.getElementById('gateMsg');
  if (now < lockoutUntil) {
    const remaining = Math.ceil((lockoutUntil - now) / 1000);
    msgEl.style.display = 'block';
    msgEl.textContent = 'Muitas tentativas. Aguarde ' + remaining + 's.';
    return;
  }

  const u = (document.getElementById('gateUser').value || '').trim().toLowerCase();
  const p = (document.getElementById('gatePass').value || '').trim();
  const remember = document.getElementById('gateRemember').checked;
  
  const [uHash, pHash] = await Promise.all([sha256Hex(u), sha256Hex(p)]);

  if (uHash === VALID_USER_HASH && pHash === VALID_PASS_HASH) {
    loginAttempts = 0;
    if (remember) {
      localStorage.setItem(AUTH_KEY, 'authenticated');
    } else {
      sessionStorage.setItem(AUTH_KEY, 'authenticated');
    }
    showToast('Acesso autorizado! Bem-vindo' + (USER_NAME ? ', ' + USER_NAME : '') + '.', 'ok');
    const gate = document.getElementById('loginGateShell');
    const app = document.getElementById('appMain');
    if (gate) gate.style.display = 'none';
    if (app) app.style.display = 'grid';
    boot();
    setTimeout(checkWelcomeNoticeModal, 400);
  } else {
    loginAttempts++;
    if (loginAttempts >= 5) {
      lockoutUntil = Date.now() + 30000;
      msgEl.style.display = 'block';
      msgEl.textContent = 'Muitas tentativas incorretas. Aguarde 30 segundos.';
    } else {
      msgEl.style.display = 'block';
      msgEl.textContent = 'Usuário ou senha incorretos.';
    }
    haptic('error');
  }
}

function checkAuthAndStart() {
  const gate = document.getElementById('loginGateShell');
  const app = document.getElementById('appMain');
  if (!VALID_USER_HASH || !AUTH_KEY) {
    if (gate) gate.style.display = 'none';
    if (app) app.style.display = 'grid';
    const logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) logoutBtn.style.display = 'none';
    boot();
    return;
  }
  if (isUserAuthenticated()) {
    if (gate) gate.style.display = 'none';
    if (app) app.style.display = 'grid';
    boot();
    setTimeout(checkWelcomeNoticeModal, 400);
  } else {
    if (app) app.style.display = 'none';
    if (gate) {
      gate.style.display = 'grid';
      const promptEl = document.getElementById('gatePrompt');
      if (promptEl && CFG.authPrompt) promptEl.textContent = CFG.authPrompt;
      const userInput = document.getElementById('gateUser');
      if (userInput && CFG.authPlaceholder) userInput.placeholder = CFG.authPlaceholder;
      const form = document.getElementById('loginGateForm');
      if (form) form.addEventListener('submit', handleLoginSubmit);
    }
  }
}

async function ensureSessionAccess(){
  return isUserAuthenticated();
}



function checkWelcomeNoticeModal() {
  if (!WELCOME_MODAL_CFG) return;
  const seenKey = WELCOME_MODAL_CFG.seenKey || `${KEY}_notice_seen_v1`;
  try {
    if (!localStorage.getItem(seenKey)) {
      const modal = document.getElementById('userWelcomeModal');
      const btn = document.getElementById('closeUserWelcomeModalBtn');
      const iconEl = document.getElementById('userWelcomeIcon');
      const badgeEl = document.getElementById('userWelcomeBadge');
      const titleEl = document.getElementById('userWelcomeTitle');
      const quoteEl = document.getElementById('userWelcomeQuote');
      if (iconEl && WELCOME_MODAL_CFG.icon) iconEl.textContent = WELCOME_MODAL_CFG.icon;
      if (badgeEl && WELCOME_MODAL_CFG.badge) badgeEl.textContent = WELCOME_MODAL_CFG.badge;
      if (titleEl && WELCOME_MODAL_CFG.title) titleEl.textContent = WELCOME_MODAL_CFG.title;
      if (quoteEl && WELCOME_MODAL_CFG.quote) quoteEl.innerHTML = WELCOME_MODAL_CFG.quote;
      if (btn && WELCOME_MODAL_CFG.btnText) btn.textContent = WELCOME_MODAL_CFG.btnText;
      if (modal) {
        modal.style.display = 'flex';
        if (btn) {
          btn.onclick = function() {
            try { localStorage.setItem(seenKey, '1'); } catch(e){}
            modal.style.opacity = '0';
            modal.style.transition = 'opacity .25s ease';
            setTimeout(() => { modal.style.display = 'none'; }, 250);
          };
        }
      }
    }
  } catch(e) {}
}



// iOS Safari Lifecycle & Persistence Protection
try {
  if (navigator.storage && navigator.storage.persist) {
    navigator.storage.persist().catch(function(){});
  }
} catch(e){}

window.addEventListener('pagehide', function(){
  try {
    if (st) {
      writeStoredState(JSON.stringify(st));
    }
    if (typeof GIST_SYNC !== 'undefined' && (GIST_SYNC.pushTimer || GIST_SYNC.pendingPush)) {
      if (GIST_SYNC.pushTimer) {
        clearTimeout(GIST_SYNC.pushTimer);
        GIST_SYNC.pushTimer = null;
      }
      GIST_SYNC.push({ keepalive: true });
    }
  } catch(e){}
});

document.addEventListener('visibilitychange', function(){
  if (document.visibilityState === 'hidden') {
    try {
      if (st) {
        writeStoredState(JSON.stringify(st));
      }
      if (typeof GIST_SYNC !== 'undefined' && (GIST_SYNC.pushTimer || GIST_SYNC.pendingPush)) {
        if (GIST_SYNC.pushTimer) {
          clearTimeout(GIST_SYNC.pushTimer);
          GIST_SYNC.pushTimer = null;
        }
        GIST_SYNC.push({ keepalive: true });
      }
    } catch(e){}
  }
});

async function boot(){
  if(API_BASE && !(await ensureSessionAccess())) return;
  rotateDay();
  bind();
  initInvestBindings();
  initStatementWalletBindings();
  renderPrivacyToggle();
  if(!el.hDate.value) el.hDate.value=today();
  syncPageFromHash();
  renderAll();
  setupPullToRefresh();
  try{ await GIST_SYNC.pull(true); }catch(e){}
  if(API_BASE){
    await hydrateFromServer();
    await hydrateShareInfo();
    await hydrateDesktopCodeBackupStatus();
    serverSync.initialized=true;
    startServerPolling();
  }
}
function bind(){
  for(var i=0;i<el.navBtns.length;i++){
    (function(btn){
      btn.addEventListener('click',function(){showPage(btn.getAttribute('data-page'));});
    })(el.navBtns[i]);
  }
  if(el.appRefreshBtn){
    el.appRefreshBtn.addEventListener('click',async function(){
      showToast('🔄 Atualizando aplicativo...','ok');
      try{
        if('caches' in window){
          const keys=await caches.keys();
          await Promise.all(keys.map(k=>caches.delete(k)));
        }
        if('serviceWorker' in navigator){
          const regs=await navigator.serviceWorker.getRegistrations();
          for(let r of regs){ await r.unregister(); }
        }
      }catch(e){}
      try{ sessionStorage.clear(); }catch(e){}
      try{
        if(window.location.search && !window.location.search.includes('code=')){
          history.replaceState(null, '', window.location.pathname);
        }
      }catch(e){}
      setTimeout(function(){
        window.location.replace(window.location.origin + window.location.pathname + '?t=' + Date.now());
      },250);
    });
  }
  if(el.logoutBtn){
    el.logoutBtn.addEventListener('click',logout);
  }
  if(el.privacyToggleBtn){
    el.privacyToggleBtn.addEventListener('click',togglePrivacyMode);
  }
  if(el.saveCodeBtn){
    el.saveCodeBtn.addEventListener('click',function(){
      GIST_SYNC.handleClick();
    });
  }
  if(el.saveAllBtn){
    el.saveAllBtn.addEventListener('click',async function(){
      try{
        await publishCurrentState('manual',true);
      }catch(err){}
    });
  }
  if(el.openShareLinkBtn){
    el.openShareLinkBtn.addEventListener('click',function(){
      if(!publishSync.links.preferred) return;
      try{ window.open(publishSync.links.preferred,'_blank','noopener'); }
      catch(err){ window.location.href=publishSync.links.preferred; }
    });
  }
  if(typeof quickAddSheet!=='undefined') quickAddSheet.init();

  function checkUrlQuickAdd(){
    const hash = (window.location.hash || '').toLowerCase();
    const search = (window.location.search || '').toLowerCase();
    if(hash.includes('quick') || search.includes('quick')){
      setTimeout(()=>{
        if(typeof quickAddSheet!=='undefined'){
          const tab = (hash.includes('card') || search.includes('card')) ? 'card' : ((hash.includes('in') || search.includes('in')) ? 'in' : 'out');
          quickAddSheet.open(tab);
        }
      }, 160);
    }
  }
  checkUrlQuickAdd();
  window.addEventListener('hashchange', checkUrlQuickAdd);

  if(el.financeChartFilters){
    el.financeChartFilters.addEventListener('click',e=>{
      const btn=e.target.closest('[data-period]');
      if(!btn) return;
      ui.financePeriod=btn.dataset.period;
      el.financeChartFilters.querySelectorAll('.filterChip').forEach(c=>c.classList.toggle('active',c===btn));
      drawFinanceChart();
      haptic('light');
    });
  }

  if(el.accountFlowFilters){
    el.accountFlowFilters.addEventListener('click',e=>{
      const btn=e.target.closest('[data-period]');
      if(!btn) return;
      ui.accountFlowPeriod=btn.dataset.period;
      el.accountFlowFilters.querySelectorAll('.filterChip').forEach(c=>c.classList.toggle('active',c===btn));
      renderAccountFlowChart();
      haptic('light');
    });
  }

  el.quickActions.addEventListener('click',e=>{
    const btn=e.target.closest('[data-quick]'); if(!btn) return;
    const act=btn.dataset.quick;
    if(act==='expense'){
      quickAddSheet.open('out');
      return;
    }
    if(act==='income'){
      quickAddSheet.open('in');
      return;
    }
    if(act==='card'){
      quickAddSheet.open('card');
      return;
    }
    if(act==='debtor'){
      showPage('debts');
      switchDebtsView('debtors');
      openDvForm();
      return;
    }
    if(act==='goal'){
      showPage('goals');
      scrollNodeIntoView(el.goalForm);
      if(el.goalName) el.goalName.focus();
    }
  });

  if(el.heroDebt){
    const debtBox=el.heroDebt.closest('.heroBox');
    if(debtBox){
      debtBox.style.cursor='pointer';
      debtBox.setAttribute('title','Abrir cobranças a receber');
      debtBox.addEventListener('click',()=>{
        showPage('debts');
        switchDebtsView('debtors');
        haptic('light');
      });
    }
  }

  el.focusStartBtn.addEventListener('click',startFocusSession);
  el.focusPauseBtn.addEventListener('click',pauseFocusSession);
  el.focusResetBtn.addEventListener('click',resetFocusSession);
  el.focusMinutesInput.addEventListener('change',()=>{
    if(st.focusSession.running) return;
    const min=Math.min(180,Math.max(1,parseInt(el.focusMinutesInput.value||'25',10)));
    st.focusSession.secondsLeft=min*60;
    save(); renderFocusSession();
  });
  el.focusHabitSelect.addEventListener('change',()=>{
    st.focusSession.habitId=el.focusHabitSelect.value||'';
    save(); renderFocusSession();
  });

  const openZenBtn=$('#openZenBtn');
  if(openZenBtn) openZenBtn.addEventListener('click',openZenMode);
  const closeZenBtn=$('#closeZenBtn');
  if(closeZenBtn) closeZenBtn.addEventListener('click',closeZenMode);
  const zenPauseBtn=$('#zenPauseBtn');
  if(zenPauseBtn){
    zenPauseBtn.addEventListener('click',()=>{
      if(st.focusSession.running){
        pauseFocusSession();
      }else{
        startFocusSession();
      }
      updateZenDisplay();
    });
  }
  const zenFinishBtn=$('#zenFinishBtn');
  if(zenFinishBtn){
    zenFinishBtn.addEventListener('click',()=>{
      completeFocusSession();
      closeZenMode();
      showToast('✓ Sessão concluída com sucesso!','ok');
    });
  }

  el.hForm.addEventListener('submit',e=>{
    e.preventDefault();
    const n=txt(el.hName.value,60), g=txt(el.hGoal.value,40), d=el.hDate.value||today();
    if(!n) return;
    st.habits.push({id:id(),name:n,goal:g,date:d,done:false});
    pushRoutineLog('add',{name:`${n}${d?` · ${dateBr(d)}`:''}`});
    el.hName.value=''; el.hGoal.value=''; el.hDate.value=today(); save(true); renderHabits(); refreshGame();
    showToast('✓ Hábito criado: '+n,'ok');
    haptic('medium');
  });

  el.hList.addEventListener('click',e=>{
    const c=e.target.closest('[data-id]'); if(!c) return;
    const h=st.habits.find(x=>x.id===c.dataset.id); if(!h) return;
    if(e.target.matches('[data-act="toggle"]')){
      toggleHabit(h.id);
    }
    if(e.target.matches('[data-act="del"]')){
      if(h.done) st.xp=Math.max(0,st.xp-XP_H);
      if(h.done) adjustSkillXp(h.skillTag||detectSkill(h.name),-25);
      pushRoutineLog('remove',h);
      st.habits=st.habits.filter(x=>x.id!==h.id);
      save(true); renderHabits(); refreshGame();
    }
  });

  if(el.homeHabitList){
    el.homeHabitList.addEventListener('click',e=>{
      const c=e.target.closest('[data-id]'); if(!c) return;
      if(e.target.matches('[data-act="toggle"]')){
        toggleHabit(c.dataset.id);
      }
    });
  }

  if(el.homeAddHabitBtn){
    el.homeAddHabitBtn.addEventListener('click',()=>{
      const name=prompt('Qual é a nova missão/hábito de hoje?');
      if(name && name.trim()){
        const n=txt(name.trim(),60);
        st.habits.push({id:id(),name:n,goal:'',done:false,date:today()});
        pushRoutineLog('add',{name:n});
        save(true); renderHabits(); refreshGame();
        haptic('success');
        showToast('✓ Missão criada: '+n,'ok');
      }
    });
  }

  el.hList.addEventListener('input',e=>{
    const c=e.target.closest('[data-id]'); if(!c) return;
    const h=st.habits.find(x=>x.id===c.dataset.id); if(!h) return;
    if(e.target.matches('[data-f="name"]')) h.name=txt(e.target.value,60);
    if(e.target.matches('[data-f="goal"]')) h.goal=txt(e.target.value,40);
    if(e.target.matches('[data-f="date"]')) h.date=e.target.value||today();
    save();
  });

  el.fGrid.addEventListener('click',e=>{
    const card=e.target.closest('[data-acc]'); if(!card) return;
    if(e.target.matches('[data-act="edit-meta"]')){
      const acc=card.dataset.acc;
      ui.balances[acc]=!ui.balances[acc];
      renderFinance();
      return;
    }
    const acc=card.dataset.acc;
    const inp=card.querySelector('[data-v]');
    const noteInp=card.querySelector('[data-note]');
    if(!inp) return;
    const raw=parseFloat((inp.value||'').replace(',','.')); const val=Number.isFinite(raw)?Math.abs(raw):0;
    const note=noteInp?txt(noteInp.value,42):'';
    if(e.target.matches('[data-act="in"]')){ if(val<=0)return; move(acc,'in',val,note); inp.value=''; if(noteInp) noteInp.value=''; }
    if(e.target.matches('[data-act="out"]')){ if(val<=0)return; move(acc,'out',val,note); inp.value=''; if(noteInp) noteInp.value=''; }
    if(e.target.matches('[data-act="set"]')){
      if(!Number.isFinite(raw)) return;
      const prev=st.balances[acc].amount; st.balances[acc].amount=raw;
      const meta=categoryMeta(note,'Ajuste manual');
      st.tx.unshift({id:id(),account:acc,type:'set',value:raw,prev,note,category:meta.label,categoryKey:meta.key,at:new Date().toISOString()});
      save(true); renderFinance(); renderSummary(); flash(document.querySelector(`[data-acc="${acc}"] [data-bal]`),raw>=prev?'in':'out'); inp.value=''; if(noteInp) noteInp.value='';
    }
  });

  el.fGrid.addEventListener('input',e=>{
    const card=e.target.closest('[data-acc]'); if(!card) return;
    const acc=card.dataset.acc; if(!st.balances[acc]) return;
    if(e.target.matches('[data-f="label"]')){ st.balances[acc].label=txt(e.target.value,26)||defLabel(acc); save(); renderHistory(); renderFoodStatement(); renderSummary(); }
  });

  el.ccEditBtn.addEventListener('click',()=>{
    ui.credit=!ui.credit;
    renderCredit();
  });
  el.ccName.addEventListener('input',e=>{
    const activeCard = getActiveCreditObj();
    const fallbackName = (IS_DEFAULT_USER && ui.activeCardSlot === 2) ? 'INFINIT' : 'Cartão weedverso';
    activeCard.name=txt(e.target.value,30)||fallbackName;
    save(true); renderCredit(); renderSummary();
  });
  function switchActiveCardSlot(slot){
    if(!IS_DEFAULT_USER) return;
    const nextSlot = Number(slot) === 2 ? 2 : 1;
    if(ui.activeCardSlot === nextSlot) return;
    ui.activeCardSlot = nextSlot;
    haptic('light');
    renderCredit();
  }
  if(el.ccSlot1Btn) el.ccSlot1Btn.addEventListener('click',()=>switchActiveCardSlot(1));
  if(el.ccSlot2Btn) el.ccSlot2Btn.addEventListener('click',()=>switchActiveCardSlot(2));
  if(el.virtualCreditCard && IS_DEFAULT_USER){
    let touchStartX=0, touchStartY=0;
    el.virtualCreditCard.addEventListener('touchstart',e=>{
      if(e.touches && e.touches.length===1){
        touchStartX=e.touches[0].clientX;
        touchStartY=e.touches[0].clientY;
      }
    },{passive:true});
    el.virtualCreditCard.addEventListener('touchend',e=>{
      if(!e.changedTouches || !e.changedTouches.length) return;
      const dx=e.changedTouches[0].clientX - touchStartX;
      const dy=e.changedTouches[0].clientY - touchStartY;
      if(Math.abs(dx) > 42 && Math.abs(dx) > Math.abs(dy) * 1.3){
        if(dx < 0) switchActiveCardSlot(2);
        else switchActiveCardSlot(1);
      }
    },{passive:true});
  }
  el.ccExpense.addEventListener('click',()=>creditMove('expense'));
  el.ccPay.addEventListener('click',()=>creditMove('payment'));
  if(IS_DEFAULT_USER){
    if(el.ccDualCardDock) el.ccDualCardDock.style.display = 'grid';
    if(el.ccQuickActionsSection) el.ccQuickActionsSection.style.display = 'none';
    if(el.ccReserveStandardLayout) el.ccReserveStandardLayout.style.display = 'none';
    if(el.ccReserveDefaultLayout) el.ccReserveDefaultLayout.style.display = 'block';
    const resTitle = document.getElementById('ccReserveTitle');
    if(resTitle) resTitle.textContent = '🛡️ Reserva do Cartão';
  } else {
    if(el.ccDualCardDock) el.ccDualCardDock.style.display = 'none';
    if(el.ccQuickActionsSection) el.ccQuickActionsSection.style.display = 'block';
    if(el.ccReserveStandardLayout) el.ccReserveStandardLayout.style.display = 'block';
    if(el.ccReserveDefaultLayout) el.ccReserveDefaultLayout.style.display = 'none';
  }
  if(el.ccReserveIn) el.ccReserveIn.addEventListener('click',()=>creditReserveMove('in', el.ccReserveValue));
  if(el.ccReserveOut) el.ccReserveOut.addEventListener('click',()=>creditReserveMove('out', el.ccReserveValue));
  if(el.ccDefaultReserveIn) el.ccDefaultReserveIn.addEventListener('click',()=>creditReserveMove('in', el.ccDefaultReserveValue));
  if(el.ccDefaultReserveOut) el.ccDefaultReserveOut.addEventListener('click',()=>creditReserveMove('out', el.ccDefaultReserveValue));
  if(el.ccTransferToContaBtn){
    el.ccTransferToContaBtn.addEventListener('click', () => {
      const activeCard = getActiveCreditObj();
      const reserved = Math.max(0, Number(activeCard && activeCard.reserved) || 0);
      if(reserved <= 0){
        showToast('O saldo reservado deste cartão já está zerado!', 'warn');
        return;
      }
      if(!st.balances.conta) st.balances.conta = { label: 'Saldo em Conta', amount: 0 };
      st.balances.conta.amount = roundMoneyValue((Number(st.balances.conta.amount) || 0) + reserved);
      activeCard.reserved = 0;
      const nowIso = new Date().toISOString();
      activeCard.tx = activeCard.tx || [];
      activeCard.tx.unshift({
        id: id(),
        type: 'reserve-out',
        value: reserved,
        desc: 'Resgate integral para conta corrente',
        category: 'Reserva cartao',
        categoryKey: 'reserva',
        at: nowIso
      });
      st.tx = st.tx || [];
      st.tx.unshift({
        id: id(),
        account: 'conta',
        type: 'in',
        value: reserved,
        note: `Resgate da reserva (${activeCard.name || 'Cartão'})`,
        category: 'Ajuste manual',
        categoryKey: 'ajuste',
        at: nowIso
      });
      haptic('success');
      save(true);
      renderAll();
      showToast(`✓ ${money(reserved)} transferido para a Conta Corrente! Reserva zerada.`, 'ok');
    });
  }
  if(el.ccChartMonth){
    el.ccChartMonth.addEventListener('change',e=>{
      ui.creditChartMonth=String((e.target&&e.target.value)||'');
      renderCreditDescChart();
    });
  }
  if(el.ccChartPrev){
    el.ccChartPrev.addEventListener('click',()=>shiftCreditChartMonthSelection(-1));
  }
  if(el.ccChartNext){
    el.ccChartNext.addEventListener('click',()=>shiftCreditChartMonthSelection(1));
  }
  if(el.ccChartReset){
    el.ccChartReset.addEventListener('click',()=>resetCreditChartMonth());
  }
  el.ccClear.addEventListener('click',()=>{
    const activeCard = getActiveCreditObj();
    activeCard.used=0; activeCard.tx=[]; save(true); renderCredit(); renderSummary();
  });

  if(el.ccQuickChips){
    el.ccQuickChips.addEventListener('click',e=>{
      const btn=e.target.closest('[data-cc-quick]'); if(!btn) return;
      const q=btn.dataset.ccQuick;
      const used=Math.max(0,Number(st.credit.used)||0);
      const reserved=Math.max(0,Number(st.credit.reserved)||0);
      if(q==='coverAll'){
        const diff=Math.max(0,used-reserved);
        if(diff<=0){ showToast('Sua fatura já está totalmente coberta pela reserva!','ok'); return; }
        st.credit.reserved+=diff;
        st.credit.tx.unshift({id:id(),type:'reserve-in',value:diff,desc:'Cobertura total da fatura',category:'Reserva cartao',categoryKey:'reserva',at:new Date().toISOString()});
        haptic('success');
        save(true); renderCredit(); renderSummary();
        showToast(`✓ Fatura 100% coberta (+${money(diff)} na reserva)!`,'ok');
      } else if(q==='res50' || q==='res100' || q==='res200'){
        const amt=q==='res50'?50:(q==='res100'?100:200);
        st.credit.reserved+=amt;
        st.credit.tx.unshift({id:id(),type:'reserve-in',value:amt,desc:`Aporte rápido reserva`,category:'Reserva cartao',categoryKey:'reserva',at:new Date().toISOString()});
        haptic('medium');
        save(true); renderCredit(); renderSummary();
        showToast(`✓ +${money(amt)} guardado na reserva!`,'ok');
      } else if(q==='payAll'){
        if(used<=0){ showToast('Não há fatura em aberto para quitar!','warn'); return; }
        if(!confirm(`Deseja registrar o pagamento integral da fatura de ${money(used)}?`)) return;
        const resUsed=Math.min(reserved,used);
        if(resUsed>0) st.credit.reserved-=resUsed;
        st.credit.used=0;
        st.credit.tx.unshift({id:id(),type:'payment',value:used,desc:'Quitação integral da fatura',category:'Pagamento cartao',categoryKey:'pagamento',at:new Date().toISOString()});
        haptic('success');
        save(true); renderCredit(); renderSummary();
        showToast('✓ Fatura quitada com sucesso!','ok');
      }
    });
  }

  function updateDebInstallmentPreview(){
    if(!el.debInstallmentPreview) return;
    const amount=parseFloat(((el.debAmount&&el.debAmount.value)||'').replace(',','.'));
    const inst=Math.min(999,Math.max(1,parseInt((el.debInstallments&&el.debInstallments.value)||'1',10)||1));
    if(IS_DEFAULT_USER && el.debAmount){
      el.debAmount.placeholder = inst > 1 ? 'Valor da parcela' : 'Valor à vista';
    }
    if(Number.isFinite(amount) && amount>0){
      if(IS_DEFAULT_USER){
        const total=roundMoneyValue(amount*inst);
        el.debInstallmentPreview.textContent=inst>1?`${inst}x de ${money(amount)} (Total: ${money(total)})`:`1x de ${money(amount)} (à vista)`;
      } else {
        const val=roundMoneyValue(amount/inst);
        el.debInstallmentPreview.textContent=inst>1?`${inst}x de ${money(val)}`:`1x de ${money(amount)} (à vista)`;
      }
    } else {
      el.debInstallmentPreview.textContent=IS_DEFAULT_USER?(inst>1?`Informe o valor da parcela (${inst}x)`:'1x à vista (informe o valor)'):(inst>1?`${inst}x parcelado`:'1x à vista');
    }
  }
  if(el.debAmount) el.debAmount.addEventListener('input',updateDebInstallmentPreview);
  if(el.debInstallments){
    el.debInstallments.addEventListener('input', () => {
      const val = parseInt(el.debInstallments.value || '1', 10);
      document.querySelectorAll('#debInstPresets .sheetTagChip').forEach(chip => {
        chip.classList.toggle('active', parseInt(chip.dataset.inst, 10) === val);
      });
      updateDebInstallmentPreview();
    });
    el.debInstallments.addEventListener('change', updateDebInstallmentPreview);
  }
  const debInstPresetsWrap = document.getElementById('debInstPresets');
  if(debInstPresetsWrap){
    debInstPresetsWrap.addEventListener('click', e => {
      const chip = e.target.closest('[data-inst]');
      if(!chip) return;
      if(el.debInstallments){
        el.debInstallments.value = chip.dataset.inst;
        updateDebInstallmentPreview();
      }
      debInstPresetsWrap.querySelectorAll('.sheetTagChip').forEach(c => c.classList.toggle('active', c === chip));
      haptic('light');
    });
  }

  function openDvForm(){
    const overlay=document.getElementById('dvFormOverlay');
    if(overlay){
      overlay.classList.add('open');
      overlay.setAttribute('aria-hidden','false');
      populateDebtorNameSuggestions();
      updateDebInstallmentPreview();
      const nInp=document.getElementById('debName');
      if(nInp) setTimeout(()=>nInp.focus(), 150);
    }
  }
  function closeDvForm(){
    const overlay=document.getElementById('dvFormOverlay');
    if(overlay){
      overlay.classList.remove('open');
      overlay.setAttribute('aria-hidden','true');
    }
  }
  function openDvSheet(){
    const overlay=document.getElementById('dvSheetOverlay');
    if(overlay){
      overlay.classList.add('open');
      overlay.setAttribute('aria-hidden','false');
    }
  }
  function closeDvSheet(){
    const overlay=document.getElementById('dvSheetOverlay');
    if(overlay){
      overlay.classList.remove('open');
      overlay.setAttribute('aria-hidden','true');
    }
  }

  function populateDebtorNameSuggestions(){
    const dl=document.getElementById('dvNameList');
    if(!dl) return;
    const names=Array.from(new Set((st.debtors||[]).map(d=>d.name).filter(Boolean)));
    dl.innerHTML=names.map(n=>`<option value="${esc(n)}"></option>`).join('');
  }

  const dvOpenBtn=document.getElementById('dvOpenFormBtn');
  if(dvOpenBtn){
    dvOpenBtn.addEventListener('click',()=>{
      openDvForm();
      haptic('light');
    });
  }

  document.querySelectorAll('[data-dv-close]').forEach(btn=>{
    btn.addEventListener('click',()=>{
      closeDvForm();
      closeDvSheet();
    });
  });

  const dvFormOverlayEl=document.getElementById('dvFormOverlay');
  if(dvFormOverlayEl){
    dvFormOverlayEl.addEventListener('click',e=>{
      if(e.target===dvFormOverlayEl) closeDvForm();
    });
  }
  const dvSheetOverlayEl=document.getElementById('dvSheetOverlay');
  if(dvSheetOverlayEl){
    dvSheetOverlayEl.addEventListener('click',e=>{
      if(e.target===dvSheetOverlayEl) closeDvSheet();
    });
  }

  let currentDebtorReason='card';
  const reasonPillsContainer=document.getElementById('dvReasonPills');
  if(reasonPillsContainer){
    reasonPillsContainer.addEventListener('click',e=>{
      const pill=e.target.closest('[data-reason]');
      if(!pill) return;
      currentDebtorReason=pill.dataset.reason;
      reasonPillsContainer.querySelectorAll('.sheetPill').forEach(p=>p.classList.toggle('active',p===pill));
      haptic('light');
    });
  }

  const debNameInput=document.getElementById('debName');
  const debNameHint=document.getElementById('dvNameHint');
  if(debNameInput){
    debNameInput.addEventListener('input',()=>{
      const val=foldText(debNameInput.value);
      if(!val || !debNameHint){ if(debNameHint) debNameHint.hidden=true; return; }
      const existing=(st.debtors||[]).filter(d=>!d.paid && foldText(d.name)===val);
      if(existing.length>0){
        const sum=roundMoneyValue(existing.reduce((s,d)=>s+debtorRemainingAmount(d),0));
        debNameHint.hidden=false;
        debNameHint.innerHTML=`💡 <strong>${safe(existing[0].name)}</strong> já tem <strong>${money(sum)}</strong> em aberto. Esta cobrança será somada ao total da pessoa.`;
      } else {
        debNameHint.hidden=true;
      }
    });
  }

  function handleDebtorFormSubmit(nameVal, amountVal, installmentsVal, noteVal, payDateVal, reasonVal, phoneVal){
    const name=txt(nameVal,30);
    const rawInputAmount=parseFloat((amountVal||'').replace(',','.'));
    const installments=Math.min(999,Math.max(1,parseInt(installmentsVal||'1',10)||1));
    const note=txt(noteVal,50);
    const payDate=payDateVal||'';
    const reason=['card','loan','split','other'].includes(reasonVal)?reasonVal:'other';
    const phone=String(phoneVal||'').replace(/\D/g,'').slice(0,15);
    if(!name||!Number.isFinite(rawInputAmount)||rawInputAmount<=0) return;
    const installmentValue=IS_DEFAULT_USER ? roundMoneyValue(rawInputAmount) : roundMoneyValue(rawInputAmount/installments);
    const amount=IS_DEFAULT_USER ? roundMoneyValue(installmentValue*installments) : roundMoneyValue(rawInputAmount);
    st.debtors.unshift({
      id:id(),
      name,
      amount,
      installmentValue,
      installments,
      installmentsPaid:0,
      reason,
      phone,
      lastChargedAt:'',
      charges:[],
      payments:[],
      note,
      payDate,
      paid:false,
      paidAt:'',
      at:new Date().toISOString()
    });
    st.debtors=st.debtors.slice(0,100);
    save(true); renderDebtors(); renderCredit(); renderSummary();
    haptic('medium');
    const instText=installments>1?` em ${installments}x de ${money(installmentValue)}`:'';
    showToast(`✓ Cobrança adicionada para ${name} (${money(amount)}${instText})!`, 'ok');
  }

  if(el.debForm){
    el.debForm.addEventListener('submit',e=>{
      e.preventDefault();
      const phoneInput=document.getElementById('debPhone');
      const phoneVal=phoneInput?phoneInput.value:'';
      handleDebtorFormSubmit(
        el.debName.value,
        el.debAmount.value,
        (el.debInstallments&&el.debInstallments.value)||'1',
        el.debNote.value,
        el.debPayDate.value,
        currentDebtorReason,
        phoneVal
      );
      el.debName.value=''; el.debAmount.value='';
      if(el.debInstallments) el.debInstallments.value='1';
      el.debNote.value=''; el.debPayDate.value='';
      if(phoneInput) phoneInput.value='';
      if(debNameHint) debNameHint.hidden=true;
      updateDebInstallmentPreview();
      closeDvForm();
    });
  }

  function switchDebtsView(view){
    ui.debtsView=view || 'debtors';
    try { localStorage.setItem(DEBTS_VIEW_KEY, ui.debtsView); } catch(e){}
    if(el.debtsMyDebtsView) el.debtsMyDebtsView.style.display=ui.debtsView==='myDebts'?'grid':'none';
    if(el.debtsDebtorsView) el.debtsDebtorsView.style.display=ui.debtsView==='debtors'?'grid':'none';
    if(el.debtsSegmentBar){
      el.debtsSegmentBar.querySelectorAll('.segmentBtn').forEach(b=>{
        b.classList.toggle('active', b.dataset.debtView===ui.debtsView);
      });
    }
  }
  window.switchDebtsView = switchDebtsView;

  if(el.debtsSegmentBar){
    el.debtsSegmentBar.addEventListener('click',e=>{
      const btn=e.target.closest('[data-debt-view]'); if(!btn) return;
      switchDebtsView(btn.dataset.debtView);
      haptic('light');
    });
  }

  function handleDebtorChargeWhatsApp(debtorId){
    const d=st.debtors.find(x=>x.id===debtorId);
    if(!d) return;
    const inst=debtorInstallments(d);
    const paidInst=debtorPaidInstallments(d);
    const instVal=debtorInstallmentValue(d);
    const remaining=debtorRemainingAmount(d);

    let msg='';
    if(inst>1){
      const nextInst=Math.min(inst, paidInst+1);
      msg=`Oi ${d.name}! Lembrete da parcela ${nextInst}/${inst} de ${money(instVal)} 😉`;
    } else {
      msg=`Oi ${d.name}! Passando pra lembrar do valor de ${money(remaining)} 😉`;
    }

    const nowIso=new Date().toISOString();
    d.lastChargedAt=nowIso;
    d.charges=d.charges||[];
    d.charges.push(nowIso);
    save(true);
    renderDebtors();

    const encoded=encodeURIComponent(msg);
    let url='';
    const cleanPhone=String(d.phone||'').replace(/\D/g,'');
    if(cleanPhone){
      const fullPhone=cleanPhone.length<=11?'55'+cleanPhone:cleanPhone;
      url=`https://wa.me/${fullPhone}?text=${encoded}`;
    } else {
      url=`https://api.whatsapp.com/send?text=${encoded}`;
    }
    window.open(url,'_blank');
    showToast(`Cobrança registrada para ${d.name}!`, 'ok');
  }

  function openDebtorReceiveSheet(debtorId){
    const d=st.debtors.find(x=>x.id===debtorId);
    if(!d) return;
    const remaining=debtorRemainingAmount(d);
    const instVal=debtorInstallmentValue(d);
    const inst=debtorInstallments(d);
    const isMulti=inst>1 && instVal<remaining;

    const defaultAcc=d.reason==='card'?'amex':'conta';

    const sheetTitle=document.getElementById('dvSheetTitle');
    if(sheetTitle) sheetTitle.textContent=`Receber de ${d.name}`;

    const body=document.getElementById('dvSheetBody');
    if(!body) return;

    const initialVal=(isMulti?instVal:remaining).toFixed(2).replace('.',',');

    body.innerHTML=`
      <div style="display:grid;gap:12px;padding:4px 0">
        <div style="display:flex;justify-content:space-between;align-items:center;background:rgba(255,255,255,.03);padding:10px 12px;border-radius:12px;border:1px solid var(--ln)">
          <span class="mut" style="font-size:.82rem">Saldo total em aberto:</span>
          <strong style="font-family:var(--font-display);font-size:1.15rem;color:var(--p)">${money(remaining)}</strong>
        </div>

        <div class="sheetField">
          <label class="mini">Valor a receber agora (valor livre)</label>
          <div class="sheetAmountWrap">
            <span class="sheetCurrency">R$</span>
            <input id="dvReceiveAmountInput" type="text" inputmode="decimal" class="sheetAmountInput" value="${initialVal}" />
          </div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:4px">
            ${isMulti?`<button type="button" class="sheetPill" data-dv-preset="${instVal}">1 parcela: ${money(instVal)}</button>`:''}
            <button type="button" class="sheetPill" data-dv-preset="${remaining}">Quitar total: ${money(remaining)}</button>
          </div>
        </div>

        <div class="sheetField">
          <label class="mini">Em qual conta o dinheiro caiu?</label>
          <div class="sheetPills" id="dvReceiveAccPills">
            <button type="button" class="sheetPill ${defaultAcc==='conta'?'active':''}" data-acc="conta">🏦 Conta (${money(st.balances.conta.amount)})</button>
            <button type="button" class="sheetPill ${defaultAcc==='amex'?'active':''}" data-acc="amex">💳 Abater ${(st.credit && st.credit.name)||'AMEX'} (Usado: ${money(st.credit.used)})</button>
            ${IS_DEFAULT_USER ? `<button type="button" class="sheetPill ${defaultAcc==='card2'?'active':''}" data-acc="card2">💳 Abater ${(st.credit2 && st.credit2.name)||'INFINIT'} (Usado: ${money((st.credit2 && st.credit2.used)||0)})</button>` : ''}
            <button type="button" class="sheetPill ${defaultAcc==='vale1'?'active':''}" data-acc="vale1">🥗 Alelo Alimentação</button>
            <button type="button" class="sheetPill ${defaultAcc==='vale2'?'active':''}" data-acc="vale2">🍽️ Alelo Refeição</button>
          </div>
        </div>

        <button type="button" id="dvConfirmReceiveBtn" class="btn sheetSubmitBtn" style="margin-top:6px">Confirmar Recebimento</button>
      </div>
    `;

    body.querySelectorAll('[data-dv-preset]').forEach(b=>{
      b.addEventListener('click',()=>{
        const val=parseFloat(b.dataset.dvPreset);
        const inp=document.getElementById('dvReceiveAmountInput');
        if(inp) inp.value=val.toFixed(2).replace('.',',');
        haptic('light');
      });
    });

    let selectedAcc=defaultAcc;
    body.querySelectorAll('#dvReceiveAccPills .sheetPill').forEach(b=>{
      b.addEventListener('click',()=>{
        selectedAcc=b.dataset.acc;
        body.querySelectorAll('#dvReceiveAccPills .sheetPill').forEach(x=>x.classList.toggle('active',x===b));
        haptic('light');
      });
    });

    const confirmBtn=document.getElementById('dvConfirmReceiveBtn');
    if(confirmBtn){
      confirmBtn.addEventListener('click',()=>{
        const rawVal=(document.getElementById('dvReceiveAmountInput').value||'').replace(',','.');
        const val=roundMoneyValue(parseFloat(rawVal));
        if(!val || val<=0){
          showToast('Informe um valor válido maior que zero!','warn');
          return;
        }
        executeDebtorPayment(d.id, val, selectedAcc);
        closeDvSheet();
      });
    }

    openDvSheet();
  }

  function executeDebtorPayment(debtorId, val, account){
    const d=st.debtors.find(x=>x.id===debtorId);
    if(!d) return;
    const nowIso=new Date().toISOString();
    val=Math.min(val, debtorRemainingAmount(d) || val);

    const prevStatus={
      paid:d.paid,
      paidAt:d.paidAt,
      payDate:d.payDate||'',
      installmentsPaid:d.installmentsPaid,
      payments:JSON.parse(JSON.stringify(d.payments||[]))
    };

    let txId=id();
    if(account==='amex' || account==='card2'){
      const targetCard = account==='card2' ? (st.credit2||(st.credit2={name:'INFINIT',used:0,reserved:0,tx:[]})) : st.credit;
      targetCard.used=Math.max(0,(Number(targetCard.used)||0)-val);
      targetCard.tx=targetCard.tx||[];
      targetCard.tx.unshift({
        id:txId,
        type:'payment',
        value:val,
        desc:`Recebido de ${d.name} (abater ${targetCard.name||'Cartão'})`,
        category:'Pagamento cartao',
        categoryKey:'pagamento',
        at:nowIso
      });
    } else {
      st.balances[account].amount=roundMoneyValue((Number(st.balances[account].amount)||0)+val);
      st.tx.unshift({
        id:txId,
        account:account,
        type:'in',
        value:val,
        note:`Recebido de ${d.name}`,
        category:'Recebimento',
        categoryKey:'recebimento',
        debtorId:d.id,
        at:nowIso
      });
      flash(document.querySelector(`[data-acc="${account}"] [data-bal]`),'in');
    }

    d.payments=d.payments||[];
    const paymentEntry={
      id:id(),
      value:val,
      at:nowIso,
      account:account,
      txId:txId
    };
    d.payments.push(paymentEntry);

    const totalPaid=d.payments.reduce((s,p)=>s+Number(p.value||0),0);
    const totalAmount=roundMoneyValue(Number(d.amount)||0);
    const instVal=debtorInstallmentValue(d);
    if(totalPaid>=totalAmount-0.01){
      d.paid=true;
      d.paidAt=nowIso;
      d.installmentsPaid=d.installments;
    } else {
      d.paid=false;
      d.paidAt='';
      d.installmentsPaid=Math.min(d.installments-1, instVal>0?Math.floor((totalPaid+0.01)/instVal):0);
      if(IS_DEFAULT_USER && d.payDate && d.installments > 1){
        const newlyPaid = Math.max(1, d.installmentsPaid - (Number(prevStatus.installmentsPaid) || 0));
        d.payDate = advancePayDateByMonths(d.payDate, newlyPaid);
      }
    }

    save(true);
    renderDebtors();
    renderFinance();
    renderCredit();
    renderSummary();
    haptic('success');
    showToast(`✓ Recebido ${money(val)} de ${d.name}!`, 'ok');

    startDebtorUndo({
      debtorId:d.id,
      paymentEntry,
      account,
      val,
      txId,
      prevStatus,
      debtorName:d.name
    });
  }

  let dvUndoState=null;
  let dvUndoTimer=null;
  let dvUndoCountdown=5;
  let dvUndoInterval=null;

  function startDebtorUndo(snapshot){
    dvUndoState=Object.assign({type:'debtor'}, snapshot);
    dvUndoCountdown=5;
    const bar=document.getElementById('dvUndoBar');
    const text=document.getElementById('dvUndoText');
    const btn=document.getElementById('dvUndoBtn');
    if(!bar || !text || !btn) return;

    if(dvUndoTimer) clearTimeout(dvUndoTimer);
    if(dvUndoInterval) clearInterval(dvUndoInterval);

    text.textContent=`Recebido ${money(snapshot.val)} de ${snapshot.debtorName}`;
    btn.textContent=`Desfazer (5s)`;
    bar.hidden=false;
    bar.style.display='flex';
    bar.classList.add('active');

    dvUndoInterval=setInterval(()=>{
      dvUndoCountdown--;
      if(dvUndoCountdown>0){
        btn.textContent=`Desfazer (${dvUndoCountdown}s)`;
      } else {
        clearInterval(dvUndoInterval);
      }
    },1000);

    dvUndoTimer=setTimeout(()=>{
      hideDebtorUndo();
    },5000);
  }

  function startMyDebtUndo(snapshot){
    dvUndoState=Object.assign({type:'myDebt'}, snapshot);
    dvUndoCountdown=5;
    const bar=document.getElementById('dvUndoBar');
    const text=document.getElementById('dvUndoText');
    const btn=document.getElementById('dvUndoBtn');
    if(!bar || !text || !btn) return;

    if(dvUndoTimer) clearTimeout(dvUndoTimer);
    if(dvUndoInterval) clearInterval(dvUndoInterval);

    text.textContent=`Pago ${money(snapshot.val)} em ${snapshot.debtName}`;
    btn.textContent=`Desfazer (5s)`;
    bar.hidden=false;
    bar.style.display='flex';
    bar.classList.add('active');

    dvUndoInterval=setInterval(()=>{
      dvUndoCountdown--;
      if(dvUndoCountdown>0){
        btn.textContent=`Desfazer (${dvUndoCountdown}s)`;
      } else {
        clearInterval(dvUndoInterval);
      }
    },1000);

    dvUndoTimer=setTimeout(()=>{
      hideDebtorUndo();
    },5000);
  }

  function hideDebtorUndo(){
    if(dvUndoTimer){ clearTimeout(dvUndoTimer); dvUndoTimer=null; }
    if(dvUndoInterval){ clearInterval(dvUndoInterval); dvUndoInterval=null; }
    dvUndoState=null;
    const bar=document.getElementById('dvUndoBar');
    if(bar){
      bar.hidden=true;
      bar.style.display='none';
      bar.classList.remove('active');
    }
  }
  hideDebtorUndo();

  function executeDebtorUndo(){
    if(!dvUndoState) return;
    const { debtorId, account, val, txId, prevStatus, debtorName }=dvUndoState;
    const d=st.debtors.find(x=>x.id===debtorId);
    if(d){
      d.paid=prevStatus.paid;
      d.paidAt=prevStatus.paidAt;
      if(prevStatus.payDate !== undefined) d.payDate=prevStatus.payDate;
      d.installmentsPaid=prevStatus.installmentsPaid;
      d.payments=prevStatus.payments;
    }
    if(account==='amex' || account==='card2'){
      const targetCard = account==='card2' ? (st.credit2||(st.credit2={name:'INFINIT',used:0,reserved:0,tx:[]})) : st.credit;
      targetCard.used=roundMoneyValue((Number(targetCard.used)||0)+val);
      targetCard.tx=(targetCard.tx||[]).filter(t=>t.id!==txId);
    } else {
      st.balances[account].amount=roundMoneyValue((Number(st.balances[account].amount)||0)-val);
      st.tx=(st.tx||[]).filter(t=>t.id!==txId);
    }

    hideDebtorUndo();
    save(true);
    renderDebtors();
    renderFinance();
    renderCredit();
    renderSummary();
    haptic('medium');
    showToast(`Recebimento de ${debtorName} desfeito com sucesso!`,'ok');
  }

  function executeMyDebtUndo(snapshot){
    const { myDebtId, account, val, txId, prevStatus, debtName }=snapshot;
    const d=st.myDebts.find(x=>x.id===myDebtId);
    if(d){
      d.paid=prevStatus.paid;
      d.paidAt=prevStatus.paidAt;
      if(prevStatus.payDate !== undefined) d.payDate=prevStatus.payDate;
      d.installmentsPaid=prevStatus.installmentsPaid;
      d.payments=prevStatus.payments;
    }
    if(account && account!=='none' && st.balances[account]){
      st.balances[account].amount=roundMoneyValue((Number(st.balances[account].amount)||0)+val);
      st.tx=(st.tx||[]).filter(t=>t.id!==txId);
    }
    hideDebtorUndo();
    save(true);
    renderMyDebts();
    renderFinance();
    renderCredit();
    renderUnifiedStatement();
    renderSummary();
    haptic('medium');
    showToast(`Pagamento de ${debtName} desfeito com sucesso!`,'ok');
  }

  const undoBarBtn=document.getElementById('dvUndoBtn');
  if(undoBarBtn){
    undoBarBtn.addEventListener('click',()=>{
      if(!dvUndoState) return;
      if(dvUndoState.type==='myDebt') executeMyDebtUndo(dvUndoState);
      else executeDebtorUndo();
    });
  }

  function openPersonTimelineSheet(personName){
    const target=foldText(personName);
    const items=(st.debtors||[]).filter(d=>foldText(d.name)===target);
    if(!items.length) return;

    const trust=personTrustBadge(personName);
    const title=document.getElementById('dvSheetTitle');
    if(title) title.innerHTML=`👤 ${safe(items[0].name)} <span class="dvTrustBadge ${trust.cls}">${trust.icon} ${trust.label}</span>`;

    const body=document.getElementById('dvSheetBody');
    if(!body) return;

    const events=[];
    let totalBorrowed=0;
    let totalPaid=0;

    items.forEach(d=>{
      const dAmt=Number(d.amount)||0;
      totalBorrowed+=dAmt;
      events.push({
        type:'created',
        date:d.at||new Date().toISOString(),
        title:`Registrou cobrança de ${money(dAmt)}`,
        detail:`${debtorReasonIcon(d.reason)} ${debtorReasonLabel(d.reason)}${d.installments>1?` em ${d.installments}x`:''}${d.note?` (${d.note})`:''}`,
        dotColor:'#ff2a55'
      });
      (d.charges||[]).forEach(c=>{
        events.push({
          type:'charged',
          date:c,
          title:`Lembrete de cobrança enviado`,
          detail:`Via WhatsApp`,
          dotColor:'#ffcf5f'
        });
      });
      (d.payments||[]).forEach(p=>{
        const pVal=Number(p.value)||0;
        totalPaid+=pVal;
        const accNames={conta:'Saldo em Conta',amex:'Abatido no AMEX',vale1:'Alelo Alimentação',vale2:'Alelo Refeição'};
        events.push({
          type:'payment',
          date:p.at,
          title:`Pagou ${money(pVal)}`,
          detail:`Recebido no ${accNames[p.account]||'Saldo em Conta'}`,
          dotColor:'#ff597d'
        });
      });
      if(d.paid && (!d.payments || !d.payments.length)){
        totalPaid+=dAmt;
        events.push({
          type:'paid',
          date:d.paidAt||d.at,
          title:`Quitou cobrança de ${money(dAmt)}`,
          detail:`Marcado como quitado`,
          dotColor:'#ff597d'
        });
      }
    });

    events.sort((a,b)=>new Date(b.date)-new Date(a.date));
    const openBalance=Math.max(0,totalBorrowed-totalPaid);

    body.innerHTML=`
      <div style="display:grid;gap:12px;padding:4px 0">
        <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px;background:rgba(255,255,255,.03);padding:10px;border-radius:12px;border:1px solid var(--ln);text-align:center">
          <div>
            <span class="mini">Total emprestado</span>
            <strong style="font-family:var(--font-display);font-size:.96rem;display:block;margin-top:2px">${money(totalBorrowed)}</strong>
          </div>
          <div>
            <span class="mini">Total recebido</span>
            <strong style="font-family:var(--font-display);font-size:.96rem;color:#ff597d;display:block;margin-top:2px">${money(totalPaid)}</strong>
          </div>
          <div>
            <span class="mini">Em aberto</span>
            <strong style="font-family:var(--font-display);font-size:.96rem;color:${openBalance>0?'#ffcf5f':'var(--p)'};display:block;margin-top:2px">${money(openBalance)}</strong>
          </div>
        </div>

        <div style="font-size:.76rem;font-weight:700;color:var(--mut);text-transform:uppercase;letter-spacing:.05em">Linha do Tempo</div>

        <div class="dvTimeline">
          ${events.map(ev=>`
            <div class="dvTimelineItem">
              <div class="dvTimelineDot" style="background:${ev.dotColor}"></div>
              <div class="dvTimelineTitle">${ev.title}</div>
              <div class="dvTimelineMeta">${shortDate(ev.date)} · ${ev.detail}</div>
            </div>
          `).join('')}
        </div>
      </div>
    `;
    openDvSheet();
  }

  function openDebtorOptionsMenu(debtorId){
    const d=st.debtors.find(x=>x.id===debtorId);
    if(!d) return;
    const title=document.getElementById('dvSheetTitle');
    if(title) title.textContent=`Opções · ${d.name}`;

    const body=document.getElementById('dvSheetBody');
    if(!body) return;

    body.innerHTML=`
      <div style="display:grid;gap:8px;padding:6px 0" id="dvMenuOptionsWrap">
        <button type="button" class="btn" style="text-align:left;display:flex;align-items:center;gap:10px;padding:10px 14px" data-menu-act="receive">
          <span>✓</span> <span>Registrar recebimento (parcial ou total)</span>
        </button>
        <button type="button" class="ghost" style="text-align:left;display:flex;align-items:center;gap:10px;padding:10px 14px" data-menu-act="charge">
          <span>💬</span> <span>Cobrar no WhatsApp com lembrete</span>
        </button>
        <button type="button" class="ghost" style="text-align:left;display:flex;align-items:center;gap:10px;padding:10px 14px" data-menu-act="timeline">
          <span>📜</span> <span>Ver linha do tempo / histórico</span>
        </button>
        <button type="button" class="ghost" style="text-align:left;display:flex;align-items:center;gap:10px;padding:10px 14px" data-menu-act="edit">
          <span>✏️</span> <span>Editar dados da cobrança</span>
        </button>
        <button type="button" class="ghost" style="text-align:left;display:flex;align-items:center;gap:10px;padding:10px 14px" data-menu-act="toggle">
          <span>🔄</span> <span>${d.paid?'Reabrir cobrança':'Marcar como quitada'}</span>
        </button>
        <button type="button" class="danger" style="text-align:left;display:flex;align-items:center;gap:10px;padding:10px 14px;margin-top:6px" data-menu-act="delete">
          <span>🗑️</span> <span>Excluir cobrança permanentemente</span>
        </button>
      </div>
    `;

    const wrap=document.getElementById('dvMenuOptionsWrap');
    if(wrap){
      wrap.addEventListener('click',e=>{
        const btn=e.target.closest('[data-menu-act]');
        if(!btn) return;
        const act=btn.dataset.menuAct;
        closeDvSheet();
        if(act==='receive') openDebtorReceiveSheet(d.id);
        else if(act==='charge') handleDebtorChargeWhatsApp(d.id);
        else if(act==='timeline') openPersonTimelineSheet(d.name);
        else if(act==='edit') openDebtorEditSheet(d.id);
        else if(act==='toggle'){
          d.paid=!d.paid;
          if(d.paid){
            d.paidAt=new Date().toISOString();
            d.installmentsPaid=d.installments;
          } else {
            d.paidAt='';
          }
          save(true); renderDebtors(); renderCredit(); renderSummary();
          showToast(d.paid?`✓ ${d.name} marcado como quitado!`:`Cobrança reaberta!`,'ok');
        }
        else if(act==='delete'){
          if(confirm(`Excluir a cobrança de ${d.name}?`)){
            st.debtors=st.debtors.filter(x=>x.id!==d.id);
            save(true); renderDebtors(); renderCredit(); renderSummary();
            showToast('Cobrança excluída.','ok');
          }
        }
      });
    }

    openDvSheet();
  }

  function openDebtorEditSheet(debtorId){
    const d=st.debtors.find(x=>x.id===debtorId);
    if(!d) return;
    const title=document.getElementById('dvSheetTitle');
    if(title) title.textContent=`Editar cobrança · ${d.name}`;

    const body=document.getElementById('dvSheetBody');
    if(!body) return;

    const inst=debtorInstallments(d);
    body.innerHTML=`
      <form id="dvEditForm" style="display:grid;gap:10px;padding:4px 0">
        <div class="sheetField">
          <label class="mini">Motivo</label>
          <div class="sheetPills" id="dvEditReasonPills">
            <button type="button" class="sheetPill ${d.reason==='card'?'active':''}" data-reason="card">💳 Passei no cartão</button>
            <button type="button" class="sheetPill ${d.reason==='loan'?'active':''}" data-reason="loan">💵 Emprestei</button>
            <button type="button" class="sheetPill ${d.reason==='split'?'active':''}" data-reason="split">🍕 Racha</button>
            <button type="button" class="sheetPill ${d.reason==='other'?'active':''}" data-reason="other">📦 Outro</button>
          </div>
        </div>
        <div class="sheetField">
          <label class="mini">Nome</label>
          <input id="dvEditName" type="text" class="sheetInput" value="${esc(d.name)}" maxlength="30" required />
        </div>
        <div class="two">
          <div class="sheetField">
            <label class="mini">${IS_DEFAULT_USER ? 'Valor da Parcela (R$)' : 'Valor Total (R$)'}</label>
            <input id="dvEditAmount" type="number" step="0.01" class="sheetInput" value="${IS_DEFAULT_USER ? (debtorInstallmentValue(d)||0) : (Number(d.amount)||0)}" required />
          </div>
          <div class="sheetField">
            <label class="mini">Parcelas (até 999)</label>
            <div style="position:relative;display:flex;align-items:center;">
              <input id="dvEditInstallments" type="number" min="1" max="999" step="1" inputmode="numeric" class="sheetInput dvInstInput" value="${inst}" style="padding-right:24px;text-align:center;font-weight:700;min-height:44px;" required />
              <span style="position:absolute;right:8px;font-size:0.84rem;font-weight:700;color:var(--mut);pointer-events:none;">x</span>
            </div>
          </div>
        </div>
        <div class="sheetTagChips" id="dvEditInstPresets" style="margin-top:2px;">
          <span class="mut" style="font-size:.72rem;margin-right:2px;align-self:center;">Atalhos:</span>
          ${[1,2,3,6,10,12,24,36,48,60,120].map(n => `<button type="button" class="sheetTagChip ${inst===n?'active':''}" data-inst="${n}">${n}x</button>`).join('')}
        </div>
        <div class="two">
          <div class="sheetField">
            <label class="mini">1º vencimento</label>
            <input id="dvEditPayDate" type="date" class="sheetInput" value="${d.payDate||''}" />
          </div>
          <div class="sheetField">
            <label class="mini">WhatsApp com DDD</label>
            <input id="dvEditPhone" type="tel" class="sheetInput" value="${esc(d.phone||'')}" placeholder="(XX) 9XXXX-XXXX" />
          </div>
        </div>
        <div class="sheetField">
          <label class="mini">Observação</label>
          <input id="dvEditNote" type="text" class="sheetInput" value="${esc(d.note||'')}" maxlength="50" placeholder="Observação opcional" />
        </div>
        <button type="submit" class="btn sheetSubmitBtn" style="margin-top:4px">Salvar Alterações</button>
      </form>
    `;

    const dvEditChips = body.querySelector('#dvEditInstPresets');
    const dvEditInstInp = document.getElementById('dvEditInstallments');
    if(dvEditChips && dvEditInstInp){
      dvEditChips.addEventListener('click', e => {
        const chip = e.target.closest('[data-inst]');
        if(!chip) return;
        dvEditInstInp.value = chip.dataset.inst;
        dvEditChips.querySelectorAll('.sheetTagChip').forEach(c => c.classList.toggle('active', c === chip));
        haptic('light');
      });
      dvEditInstInp.addEventListener('input', () => {
        const val = parseInt(dvEditInstInp.value || '1', 10);
        dvEditChips.querySelectorAll('.sheetTagChip').forEach(c => c.classList.toggle('active', parseInt(c.dataset.inst, 10) === val));
      });
    }

    let editReason=d.reason||'other';
    body.querySelectorAll('#dvEditReasonPills .sheetPill').forEach(p=>{
      p.addEventListener('click',()=>{
        editReason=p.dataset.reason;
        body.querySelectorAll('#dvEditReasonPills .sheetPill').forEach(x=>x.classList.toggle('active',x===p));
        haptic('light');
      });
    });

    const form=document.getElementById('dvEditForm');
    if(form){
      form.addEventListener('submit',e=>{
        e.preventDefault();
        const newName=txt(document.getElementById('dvEditName').value, 30);
        const newAmt=parseFloat(document.getElementById('dvEditAmount').value);
        const newInst=Math.min(999, Math.max(1, parseInt(document.getElementById('dvEditInstallments').value, 10)||1));
        if(!newName || !Number.isFinite(newAmt) || newAmt<=0) return;

        d.name=newName;
        d.installments=newInst;
        if(IS_DEFAULT_USER){
          d.installmentValue=roundMoneyValue(newAmt);
          d.amount=roundMoneyValue(newAmt*newInst);
        } else {
          d.amount=roundMoneyValue(newAmt);
          d.installmentValue=roundMoneyValue(newAmt/newInst);
        }
        d.payDate=document.getElementById('dvEditPayDate').value||'';
        d.phone=String(document.getElementById('dvEditPhone').value||'').replace(/\D/g,'').slice(0,15);
        d.note=txt(document.getElementById('dvEditNote').value, 50);
        d.reason=editReason;

        const totalPaid=(d.payments||[]).reduce((s,p)=>s+Number(p.value||0), 0);
        if(totalPaid>=d.amount-0.01){
          d.paid=true;
          d.installmentsPaid=d.installments;
        } else {
          d.paid=false;
          d.installmentsPaid=Math.min(d.installments-1, d.installmentValue>0?Math.floor((totalPaid+0.01)/d.installmentValue):0);
        }

        save(true);
        renderDebtors();
        renderCredit();
        renderSummary();
        closeDvSheet();
        showToast('✓ Cobrança atualizada!','ok');
      });
    }
    openDvSheet();
  }

  function handleDebtorBoardClick(e){
    const chargeBtn=e.target.closest('[data-act="dv-charge-wa"]');
    if(chargeBtn){
      handleDebtorChargeWhatsApp(chargeBtn.dataset.deb);
      return;
    }
    const receiveBtn=e.target.closest('[data-act="dv-open-receive"]');
    if(receiveBtn){
      openDebtorReceiveSheet(receiveBtn.dataset.deb);
      return;
    }
    const menuBtn=e.target.closest('[data-act="dv-open-menu"]');
    if(menuBtn){
      openDebtorOptionsMenu(menuBtn.dataset.deb);
      return;
    }
    const historyBtn=e.target.closest('[data-act="dv-person-history"]');
    if(historyBtn){
      openPersonTimelineSheet(historyBtn.dataset.person);
      return;
    }
    const groupHead=e.target.closest('[data-act="dv-toggle-group"]');
    if(groupHead){
      const key=groupHead.dataset.personKey;
      ui.debtors['grp_'+key]=!ui.debtors['grp_'+key];
      renderDebtors();
      return;
    }
  }

  if(el.debList) el.debList.addEventListener('click', handleDebtorBoardClick);
  if(el.debtsPageDebList && el.debtsPageDebList !== el.debList) el.debtsPageDebList.addEventListener('click', handleDebtorBoardClick);

  // Long press support on mobile cards
  let dvTouchTimer=null;
  let dvTouchMoved=false;
  if(el.debList){
    el.debList.addEventListener('touchstart',e=>{
      const card=e.target.closest('.dvCard');
      if(!card || e.target.closest('button')) return;
      dvTouchMoved=false;
      dvTouchTimer=setTimeout(()=>{
        if(!dvTouchMoved && card.dataset.deb){
          haptic('medium');
          openDebtorOptionsMenu(card.dataset.deb);
        }
      },520);
    },{passive:true});
    el.debList.addEventListener('touchmove',()=>{ dvTouchMoved=true; if(dvTouchTimer) clearTimeout(dvTouchTimer); },{passive:true});
    el.debList.addEventListener('touchend',()=>{ if(dvTouchTimer) clearTimeout(dvTouchTimer); },{passive:true});
    el.debList.addEventListener('touchcancel',()=>{ if(dvTouchTimer) clearTimeout(dvTouchTimer); },{passive:true});
  }

  // Modern Minhas Dívidas System
  function openMdForm(){
    const overlay = document.getElementById('mdFormOverlay');
    if(!overlay) return;
    overlay.classList.add('open');
    overlay.setAttribute('aria-hidden', 'false');
    populateMyDebtNameSuggestions();
    updateMdInstallmentPreview();
    const nameInput = document.getElementById('mdName');
    if(nameInput) setTimeout(() => nameInput.focus(), 150);
  }

  function closeMdForm(){
    const overlay = document.getElementById('mdFormOverlay');
    if(!overlay) return;
    overlay.classList.remove('open');
    overlay.setAttribute('aria-hidden', 'true');
  }

  function openMdSheet(){
    const overlay = document.getElementById('mdSheetOverlay');
    if(!overlay) return;
    overlay.classList.add('open');
    overlay.setAttribute('aria-hidden', 'false');
  }

  function closeMdSheet(){
    const overlay = document.getElementById('mdSheetOverlay');
    if(!overlay) return;
    overlay.classList.remove('open');
    overlay.setAttribute('aria-hidden', 'true');
  }

  const mdOpenBtn = document.getElementById('mdOpenFormBtn');
  if(mdOpenBtn) mdOpenBtn.addEventListener('click', openMdForm);

  document.querySelectorAll('[data-md-close]').forEach(b => {
    b.addEventListener('click', () => { closeMdForm(); closeMdSheet(); });
  });

  const mdFormOverlayEl = document.getElementById('mdFormOverlay');
  if(mdFormOverlayEl){
    mdFormOverlayEl.addEventListener('click', e => {
      if(e.target === mdFormOverlayEl) closeMdForm();
    });
  }
  const mdSheetOverlayEl = document.getElementById('mdSheetOverlay');
  if(mdSheetOverlayEl){
    mdSheetOverlayEl.addEventListener('click', e => {
      if(e.target === mdSheetOverlayEl) closeMdSheet();
    });
  }

  let currentMyDebtReason = 'house';
  const mdReasonPills = document.getElementById('mdReasonPills');
  if(mdReasonPills){
    mdReasonPills.addEventListener('click', e => {
      const pill = e.target.closest('[data-reason]');
      if(!pill) return;
      currentMyDebtReason = pill.dataset.reason;
      mdReasonPills.querySelectorAll('.sheetPill').forEach(p => p.classList.toggle('active', p === pill));
      haptic('light');
    });
  }

  function populateMyDebtNameSuggestions(){
    const datalist = document.getElementById('mdNameList');
    const chipsWrap = document.getElementById('mdNameSuggestions');
    const debts = st.myDebts || [];
    const uniqueNames = Array.from(new Set(debts.map(d => (d.name || '').trim()).filter(Boolean)));
    if(datalist){
      datalist.innerHTML = uniqueNames.map(n => `<option value="${esc(n)}"></option>`).join('');
    }
    if(chipsWrap){
      if(!uniqueNames.length){
        chipsWrap.innerHTML = '';
      } else {
        chipsWrap.innerHTML = uniqueNames.slice(0, 6).map(n => 
          `<button type="button" class="tagChip" data-md-suggest="${esc(n)}">${safe(n)}</button>`
        ).join('');
      }
    }
  }

  const mdNameSuggestionsEl = document.getElementById('mdNameSuggestions');
  if(mdNameSuggestionsEl){
    mdNameSuggestionsEl.addEventListener('click', e => {
      const chip = e.target.closest('[data-md-suggest]');
      if(!chip) return;
      const inp = document.getElementById('mdName');
      if(inp){
        inp.value = chip.dataset.mdSuggest;
        inp.dispatchEvent(new Event('input'));
        haptic('light');
      }
    });
  }

  const mdNameInput = document.getElementById('mdName');
  const mdNameHint = document.getElementById('mdNameHint');
  if(mdNameInput){
    mdNameInput.addEventListener('input', () => {
      const val = foldText(mdNameInput.value);
      if(!val || !mdNameHint){ if(mdNameHint) { mdNameHint.hidden = true; mdNameHint.style.display = 'none'; } return; }
      const existing = (st.myDebts || []).filter(d => !d.paid && foldText(d.name) === val);
      if(existing.length > 0){
        const sum = roundMoneyValue(existing.reduce((s,d) => s + debtRemainingAmount(d), 0));
        mdNameHint.hidden = false;
        mdNameHint.style.display = 'block';
        mdNameHint.innerHTML = `💡 <strong>${safe(existing[0].name)}</strong> já tem <strong>${money(sum)}</strong> em aberto. Esta conta será somada ao favorecido.`;
      } else {
        mdNameHint.hidden = true;
        mdNameHint.style.display = 'none';
      }
    });
  }

  function updateMdInstallmentPreview(){
    const prev = document.getElementById('mdInstallmentPreview');
    const amtInp = document.getElementById('mdAmount');
    const instInp = document.getElementById('mdInstallments');
    if(!prev) return;
    const amount = parseFloat(((amtInp && amtInp.value) || '').replace(',', '.'));
    const inst = Math.min(999, Math.max(1, parseInt(((instInp && instInp.value) || '1'), 10) || 1));
    if(IS_DEFAULT_USER && amtInp){
      amtInp.placeholder = inst > 1 ? 'Valor da parcela' : 'Valor à vista';
    }
    if(Number.isFinite(amount) && amount > 0){
      if(IS_DEFAULT_USER){
        const total = roundMoneyValue(amount * inst);
        prev.textContent = inst > 1 ? `${inst}x de ${money(amount)} (Total: ${money(total)})` : `1x de ${money(amount)} (à vista)`;
      } else {
        const val = roundMoneyValue(amount / inst);
        prev.textContent = inst > 1 ? `${inst}x de ${money(val)}` : `1x de ${money(amount)} (à vista)`;
      }
    } else {
      prev.textContent = IS_DEFAULT_USER ? (inst > 1 ? `Informe o valor da parcela (${inst}x)` : '1x à vista (informe o valor)') : (inst > 1 ? `${inst}x parcelado` : '1x à vista');
    }
  }

  const mdAmountInp = document.getElementById('mdAmount');
  const mdInstallmentsInp = document.getElementById('mdInstallments');
  if(mdAmountInp) mdAmountInp.addEventListener('input', updateMdInstallmentPreview);
  if(mdInstallmentsInp){
    mdInstallmentsInp.addEventListener('input', () => {
      const val = parseInt(mdInstallmentsInp.value || '1', 10);
      document.querySelectorAll('#mdInstPresets .sheetTagChip').forEach(chip => {
        chip.classList.toggle('active', parseInt(chip.dataset.inst, 10) === val);
      });
      updateMdInstallmentPreview();
    });
    mdInstallmentsInp.addEventListener('change', updateMdInstallmentPreview);
  }

  const mdInstPresetsWrap = document.getElementById('mdInstPresets');
  if(mdInstPresetsWrap){
    mdInstPresetsWrap.addEventListener('click', e => {
      const chip = e.target.closest('[data-inst]');
      if(!chip) return;
      const instVal = chip.dataset.inst;
      if(mdInstallmentsInp){
        mdInstallmentsInp.value = instVal;
        updateMdInstallmentPreview();
      }
      mdInstPresetsWrap.querySelectorAll('.sheetTagChip').forEach(c => c.classList.toggle('active', c === chip));
      haptic('light');
    });
  }

  const mdFormEl = document.getElementById('mdForm');
  if(mdFormEl){
    mdFormEl.addEventListener('submit', e => {
      e.preventDefault();
      const name = txt((document.getElementById('mdName')||{}).value, 30);
      const rawAmt = ((document.getElementById('mdAmount')||{}).value || '').replace(',', '.');
      const amount = parseFloat(rawAmt);
      const installments = Math.min(999, Math.max(1, parseInt(((document.getElementById('mdInstallments')||{}).value || '1'), 10) || 1));
      const payDate = ((document.getElementById('mdPayDate')||{}).value || '').trim();
      const note = txt((document.getElementById('mdNote')||{}).value, 50);
      if(!name || !Number.isFinite(amount) || amount <= 0) return;

      const unitValue = IS_DEFAULT_USER ? roundMoneyValue(amount) : roundMoneyValue(amount / installments);
      const newEntry = {
        id: id(),
        name,
        amount: unitValue,
        installmentValue: unitValue,
        installments,
        installmentsPaid: 0,
        note,
        payDate,
        paid: false,
        paidAt: '',
        at: new Date().toISOString(),
        reason: currentMyDebtReason || 'house',
        payments: []
      };

      if(!Array.isArray(st.myDebts)) st.myDebts = [];
      st.myDebts.unshift(newEntry);
      st.myDebts = st.myDebts.slice(0, 100);

      save(true);
      renderMyDebts();
      renderCredit();
      renderSummary();
      closeMdForm();
      haptic('success');
      const totalDebtVal = roundMoneyValue(unitValue * installments);
      const instMsg = installments > 1 ? ` (${installments}x de ${money(unitValue)} · Total ${money(totalDebtVal)})` : ` (${money(unitValue)})`;
      showToast(`✓ Dívida "${name}"${instMsg} adicionada!`, 'ok');

      mdFormEl.reset();
      if(mdNameHint) { mdNameHint.hidden = true; mdNameHint.style.display = 'none'; }
      updateMdInstallmentPreview();
    });
  }

  function openMyDebtPaySheet(debtId){
    const d = (st.myDebts || []).find(x => x.id === debtId);
    if(!d) return;

    const title = document.getElementById('mdSheetTitle');
    if(title) title.textContent = `Pagar parcela · ${d.name}`;

    const body = document.getElementById('mdSheetBody');
    if(!body) return;

    const inst = debtInstallments(d);
    const paidInst = debtPaidInstallments(d);
    const instVal = debtInstallmentValue(d);
    const remaining = debtRemainingAmount(d);
    const suggestedVal = instVal > 0 && instVal < remaining ? instVal : remaining;

    body.innerHTML = `
      <div style="display:grid;gap:12px;padding:4px 0">
        <div style="background:rgba(255,255,255,.03);padding:10px 12px;border-radius:12px;border:1px solid var(--ln);display:flex;justify-content:space-between;align-items:center">
          <div>
            <strong style="font-size:.94rem;color:#fff">${safe(d.name)}</strong>
            <span style="display:block;font-size:.72rem;color:var(--mut);margin-top:2px">
              ${inst > 1 ? `Parcela ${paidInst + 1}/${inst} · unitária ${money(instVal)}` : 'À vista'}
            </span>
          </div>
          <div style="text-align:right">
            <span class="mini">Total pendente</span>
            <strong style="display:block;font-family:var(--font-display);font-size:1.02rem;color:var(--p)">${money(remaining)}</strong>
          </div>
        </div>

        <div class="sheetField">
          <label class="mini">Valor a pagar agora</label>
          <div class="sheetAmountWrap">
            <span class="sheetCurrency">R$</span>
            <input id="mdPayVal" type="number" step="0.01" inputmode="decimal" class="sheetAmountInput" value="${suggestedVal}" required />
          </div>
          <div style="display:flex;gap:6px;margin-top:4px;flex-wrap:wrap">
            <button type="button" class="sheetPill active" data-md-quick="${suggestedVal}">Parcela: ${money(suggestedVal)}</button>
            ${remaining !== suggestedVal ? `<button type="button" class="sheetPill" data-md-quick="${remaining}">Quitar tudo: ${money(remaining)}</button>` : ''}
          </div>
        </div>

        <div class="sheetField">
          <label class="mini">De qual conta saiu o dinheiro?</label>
          <div class="sheetPills" id="mdPayAccPills">
            <button type="button" class="sheetPill active" data-acc="conta">🏦 Conta (${money(st.balances.conta.amount)})</button>
            <button type="button" class="sheetPill" data-acc="vale1">🥗 VA Mercado (${money(st.balances.vale1.amount)})</button>
            <button type="button" class="sheetPill" data-acc="vale2">🍽️ VA Refeição (${money(st.balances.vale2.amount)})</button>
            <button type="button" class="sheetPill" data-acc="none">⚪ Apenas registrar baixa</button>
          </div>
        </div>

        <button type="button" id="mdConfirmPayBtn" class="btn sheetSubmitBtn" style="margin-top:4px">
          ✓ Confirmar pagamento de ${money(suggestedVal)}
        </button>
      </div>
    `;

    let selectedAcc = 'conta';
    const payValInp = document.getElementById('mdPayVal');
    const confirmBtn = document.getElementById('mdConfirmPayBtn');
    const accPillsWrap = document.getElementById('mdPayAccPills');

    function updateConfirmBtn(){
      const val = parseFloat((payValInp && payValInp.value) || 0) || 0;
      if(confirmBtn) confirmBtn.textContent = `✓ Confirmar pagamento de ${money(val)}`;
    }

    if(payValInp) payValInp.addEventListener('input', updateConfirmBtn);

    body.addEventListener('click', e => {
      const qBtn = e.target.closest('[data-md-quick]');
      if(qBtn){
        const val = parseFloat(qBtn.dataset.mdQuick);
        if(payValInp) payValInp.value = val;
        body.querySelectorAll('[data-md-quick]').forEach(b => b.classList.toggle('active', b === qBtn));
        updateConfirmBtn();
        haptic('light');
        return;
      }
      const accBtn = e.target.closest('[data-acc]');
      if(accBtn && accPillsWrap && accPillsWrap.contains(accBtn)){
        selectedAcc = accBtn.dataset.acc;
        accPillsWrap.querySelectorAll('.sheetPill').forEach(b => b.classList.toggle('active', b === accBtn));
        haptic('light');
      }
    });

    if(confirmBtn){
      confirmBtn.addEventListener('click', () => {
        const val = parseFloat((payValInp && payValInp.value) || 0);
        if(!Number.isFinite(val) || val <= 0){
          showToast('Informe um valor de pagamento válido.', 'warn');
          return;
        }

        const prevStatus = {
          paid: d.paid,
          paidAt: d.paidAt || '',
          payDate: d.payDate || '',
          installmentsPaid: debtPaidInstallments(d),
          payments: [...(d.payments || [])]
        };

        const paymentEntry = {
          id: id(),
          value: val,
          account: selectedAcc,
          at: new Date().toISOString()
        };

        if(!Array.isArray(d.payments)) d.payments = [];
        d.payments.push(paymentEntry);

        const totalPaid = d.payments.reduce((s,p) => s + Number(p.value || 0), 0);
        const totalDebt = roundMoneyValue(inst * instVal);

        if(totalPaid >= totalDebt - 0.01){
          d.paid = true;
          d.paidAt = new Date().toISOString();
          d.installmentsPaid = inst;
        } else {
          d.paid = false;
          d.installmentsPaid = instVal > 0 ? Math.min(inst - 1, Math.floor((totalPaid + 0.01) / instVal)) : 0;
          if(IS_DEFAULT_USER && d.payDate && inst > 1){
            const newlyPaid = Math.max(1, d.installmentsPaid - (Number(prevStatus.installmentsPaid) || 0));
            d.payDate = advancePayDateByMonths(d.payDate, newlyPaid);
          }
        }

        let txId = null;
        if(selectedAcc !== 'none' && st.balances[selectedAcc]){
          st.balances[selectedAcc].amount = roundMoneyValue((Number(st.balances[selectedAcc].amount) || 0) - val);
          txId = id();
          const nextInst = Math.min(inst, prevStatus.installmentsPaid + 1);
          const note = inst > 1 ? `Parcela ${nextInst}/${inst} ${txt(d.name, 30)}` : `Pagamento ${txt(d.name, 30)}`;
          const meta = categoryMeta(note, 'Parcela divida');
          st.tx.unshift({
            id: txId,
            account: selectedAcc,
            type: 'out',
            value: val,
            note,
            category: meta.label,
            categoryKey: meta.key,
            myDebtId: d.id,
            myDebtInstallment: nextInst,
            at: new Date().toISOString()
          });
        }

        closeMdSheet();
        save(true);
        renderMyDebts();
        renderFinance();
        renderCredit();
        renderUnifiedStatement();
        renderSummary();
        haptic('success');
        showToast(`✓ Pagamento de ${money(val)} em ${d.name} registrado!`, 'ok');

        startMyDebtUndo({
          myDebtId: d.id,
          account: selectedAcc,
          val,
          txId,
          prevStatus,
          debtName: d.name
        });
      });
    }

    openMdSheet();
  }

  function openMyDebtOptionsMenu(debtId){
    const d = (st.myDebts || []).find(x => x.id === debtId);
    if(!d) return;

    const title = document.getElementById('mdSheetTitle');
    if(title) title.textContent = `Opções · ${d.name}`;

    const body = document.getElementById('mdSheetBody');
    if(!body) return;

    body.innerHTML = `
      <div style="display:grid;gap:8px;padding:6px 0" id="mdMenuOptionsWrap">
        <button type="button" class="btn" style="text-align:left;display:flex;align-items:center;gap:10px;padding:10px 14px" data-menu-act="pay">
          <span>✓</span> <span>Registrar pagamento (parcela ou livre)</span>
        </button>
        <button type="button" class="ghost" style="text-align:left;display:flex;align-items:center;gap:10px;padding:10px 14px" data-menu-act="change-inst">
          <span>🔢</span> <span>Alterar parcelas (${debtPaidInstallments(d)}/${debtInstallments(d)}x)</span>
        </button>
        <button type="button" class="ghost" style="text-align:left;display:flex;align-items:center;gap:10px;padding:10px 14px" data-menu-act="timeline">
          <span>📜</span> <span>Ver linha do tempo / histórico</span>
        </button>
        <button type="button" class="ghost" style="text-align:left;display:flex;align-items:center;gap:10px;padding:10px 14px" data-menu-act="edit">
          <span>✏️</span> <span>Editar dados completos da dívida</span>
        </button>
        <button type="button" class="ghost" style="text-align:left;display:flex;align-items:center;gap:10px;padding:10px 14px" data-menu-act="toggle">
          <span>🔄</span> <span>${d.paid ? 'Reabrir dívida' : 'Marcar como quitada'}</span>
        </button>
        <button type="button" class="danger" style="text-align:left;display:flex;align-items:center;gap:10px;padding:10px 14px;margin-top:6px" data-menu-act="delete">
          <span>🗑️</span> <span>Excluir dívida permanentemente</span>
        </button>
      </div>
    `;

    const wrap = document.getElementById('mdMenuOptionsWrap');
    if(wrap){
      wrap.addEventListener('click', e => {
        const btn = e.target.closest('[data-menu-act]');
        if(!btn) return;
        const act = btn.dataset.menuAct;
        closeMdSheet();
        if(act === 'pay') openMyDebtPaySheet(d.id);
        else if(act === 'change-inst') openMyDebtChangeInstallmentsSheet(d.id);
        else if(act === 'timeline') openCreditorTimelineSheet(d.name);
        else if(act === 'edit') openMyDebtEditSheet(d.id);
        else if(act === 'toggle'){
          d.paid = !d.paid;
          if(d.paid){
            d.paidAt = new Date().toISOString();
            d.installmentsPaid = debtInstallments(d);
          } else {
            d.paidAt = '';
          }
          save(true);
          renderMyDebts();
          renderCredit();
          renderSummary();
          showToast(d.paid ? `✓ ${d.name} marcada como quitada!` : 'Dívida reaberta!', 'ok');
        }
        else if(act === 'delete'){
          if(confirm(`Excluir a dívida de ${d.name}?`)){
            st.myDebts = (st.myDebts || []).filter(x => x.id !== d.id);
            st.tx = (st.tx || []).map(t => t.myDebtId === d.id ? Object.assign({}, t, { myDebtId: '', myDebtInstallment: 0 }) : t);
            save(true);
            renderMyDebts();
            renderCredit();
            renderSummary();
            showToast('Dívida excluída.', 'ok');
          }
        }
      });
    }

    openMdSheet();
  }

  function openCreditorTimelineSheet(creditorName){
    const target = foldText(creditorName);
    const items = (st.myDebts || []).filter(d => foldText(d.name) === target);
    if(!items.length) return;

    const title = document.getElementById('mdSheetTitle');
    const reasonIcon = myDebtReasonIcon(items[0]);
    if(title) title.innerHTML = `${reasonIcon} ${safe(items[0].name)} <span class="tag ok" style="margin-left:6px">${items.length} ${items.length===1?'conta':'contas'}</span>`;

    const body = document.getElementById('mdSheetBody');
    if(!body) return;

    let totalContracted = 0;
    let totalPaid = 0;
    const events = [];

    items.forEach(d => {
      const inst = debtInstallments(d);
      const instVal = debtInstallmentValue(d);
      const dTotal = roundMoneyValue(inst * instVal);
      totalContracted += dTotal;

      events.push({
        type: 'created',
        date: d.at || new Date().toISOString(),
        title: `Cadastrou dívida de ${money(dTotal)}`,
        detail: inst > 1 ? `${inst}x de ${money(instVal)} · ${d.note || 'Sem observação'}` : `${d.note || 'À vista'}`,
        dotColor: '#ff2a55'
      });

      (d.payments || []).forEach(p => {
        const pVal = Number(p.value) || 0;
        totalPaid += pVal;
        const accNames = { conta: 'Saldo em Conta', vale1: 'VA Mercado', vale2: 'VA Refeição', none: 'Baixa direta' };
        events.push({
          type: 'payment',
          date: p.at,
          title: `Pagou ${money(pVal)}`,
          detail: `Debitado de ${accNames[p.account] || 'Saldo em Conta'}`,
          dotColor: '#ff597d'
        });
      });

      if(d.paid && (!d.payments || !d.payments.length)){
        totalPaid += dTotal;
        events.push({
          type: 'paid',
          date: d.paidAt || d.at,
          title: `Quitou conta de ${money(dTotal)}`,
          detail: 'Marcado como quitado',
          dotColor: '#ff597d'
        });
      }
    });

    events.sort((a,b) => new Date(b.date) - new Date(a.date));
    const openBalance = Math.max(0, totalContracted - totalPaid);

    body.innerHTML = `
      <div style="display:grid;gap:12px;padding:4px 0">
        <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px;background:rgba(255,255,255,.03);padding:10px;border-radius:12px;border:1px solid var(--ln);text-align:center">
          <div>
            <span class="mini">Total contratado</span>
            <strong style="font-family:var(--font-display);font-size:.96rem;display:block;margin-top:2px">${money(totalContracted)}</strong>
          </div>
          <div>
            <span class="mini">Total pago</span>
            <strong style="font-family:var(--font-display);font-size:.96rem;color:#ff597d;display:block;margin-top:2px">${money(totalPaid)}</strong>
          </div>
          <div>
            <span class="mini">Em aberto</span>
            <strong style="font-family:var(--font-display);font-size:.96rem;color:${openBalance > 0 ? '#ffcf5f' : 'var(--p)'};display:block;margin-top:2px">${money(openBalance)}</strong>
          </div>
        </div>

        <div style="font-size:.76rem;font-weight:700;color:var(--mut);text-transform:uppercase;letter-spacing:.05em">Linha do Tempo</div>

        <div class="dvTimeline">
          ${events.map(ev => `
            <div class="dvTimelineItem">
              <div class="dvTimelineDot" style="background:${ev.dotColor}"></div>
              <div class="dvTimelineTitle">${ev.title}</div>
              <div class="dvTimelineMeta">${shortDate(ev.date)} · ${ev.detail}</div>
            </div>
          `).join('')}
        </div>
      </div>
    `;
    openMdSheet();
  }

  function openMyDebtChangeInstallmentsSheet(debtId){
    const d = (st.myDebts || []).find(x => x.id === debtId);
    if(!d) return;

    const title = document.getElementById('mdSheetTitle');
    if(title) title.textContent = `Alterar parcelas · ${d.name}`;

    const body = document.getElementById('mdSheetBody');
    if(!body) return;

    const totalInst = debtInstallments(d);
    const paidInst = debtPaidInstallments(d);
    const instVal = debtInstallmentValue(d);

    body.innerHTML = `
      <form id="mdChangeInstForm" style="display:grid;gap:12px;padding:4px 0">
        <div style="padding:10px 12px;border-radius:10px;background:rgba(255,255,255,.04);border:1px solid var(--ln);font-size:.82rem;line-height:1.4">
          <div style="font-weight:700;color:#fff">${esc(d.name)}</div>
          <div class="mut">Atualmente: <strong style="color:var(--txt)">${paidInst}/${totalInst} parcelas</strong> de ${money(instVal)}</div>
        </div>

        <div class="sheetField">
          <label class="mini">Total de parcelas (1 a 999)</label>
          <div style="position:relative;display:flex;align-items:center;">
            <input id="mdQuickTotalInst" type="number" min="1" max="999" step="1" inputmode="numeric" class="sheetInput dvInstInput" value="${totalInst}" style="padding-right:26px;text-align:center;font-weight:700;font-size:1.1rem;min-height:46px;" required />
            <span style="position:absolute;right:12px;font-size:.9rem;font-weight:700;color:var(--mut);pointer-events:none;">x</span>
          </div>
          <div class="sheetTagChips" id="mdQuickInstPresets" style="margin-top:6px;">
            <span class="mut" style="font-size:.72rem;margin-right:2px;align-self:center;">Atalhos:</span>
            ${[1, 2, 3, 6, 10, 12, 18, 24, 36, 48, 60, 120, 240, 360].map(n => `<button type="button" class="sheetTagChip ${totalInst===n?'active':''}" data-inst="${n}">${n}x</button>`).join('')}
          </div>
        </div>

        <div class="sheetField">
          <label class="mini">Quantas parcelas já foram pagas?</label>
          <input id="mdQuickPaidInst" type="number" min="0" max="999" step="1" inputmode="numeric" class="sheetInput" value="${paidInst}" style="text-align:center;font-weight:700;min-height:42px;" required />
        </div>

        <button type="submit" class="btn sheetSubmitBtn" style="margin-top:4px">Salvar novas parcelas</button>
      </form>
    `;

    const presetsWrap = document.getElementById('mdQuickInstPresets');
    const totalInput = document.getElementById('mdQuickTotalInst');
    if(presetsWrap && totalInput){
      presetsWrap.addEventListener('click', e => {
        const btn = e.target.closest('[data-inst]');
        if(!btn) return;
        totalInput.value = btn.dataset.inst;
        presetsWrap.querySelectorAll('.sheetTagChip').forEach(b => b.classList.toggle('active', b === btn));
        haptic('light');
      });
      totalInput.addEventListener('input', () => {
        const val = parseInt(totalInput.value || '1', 10);
        presetsWrap.querySelectorAll('.sheetTagChip').forEach(b => b.classList.toggle('active', parseInt(b.dataset.inst, 10) === val));
      });
    }

    const form = document.getElementById('mdChangeInstForm');
    if(form){
      form.addEventListener('submit', e => {
        e.preventDefault();
        const newTotal = Math.min(999, Math.max(1, parseInt(((document.getElementById('mdQuickTotalInst')||{}).value || '1'), 10) || 1));
        const newPaid = Math.min(newTotal, Math.max(0, parseInt(((document.getElementById('mdQuickPaidInst')||{}).value || '0'), 10) || 0));
        const oldPaid = debtPaidInstallments(d);

        d.installments = newTotal;
        d.installmentsPaid = newPaid;
        d.paid = newPaid >= newTotal;
        if(d.paid){
          if(!d.paidAt) d.paidAt = new Date().toISOString();
        } else {
          d.paidAt = '';
          if(IS_DEFAULT_USER && d.payDate && newTotal > 1 && newPaid !== oldPaid){
            d.payDate = advancePayDateByMonths(d.payDate, newPaid - oldPaid);
          }
        }

        save(true);
        renderMyDebts();
        renderCredit();
        renderSummary();
        closeMdSheet();
        haptic('success');
        showToast(`✓ Parcelas de ${d.name} alteradas para ${newPaid}/${newTotal}!`, 'ok');
      });
    }

    openMdSheet();
  }

  function openMyDebtEditSheet(debtId){
    const d = (st.myDebts || []).find(x => x.id === debtId);
    if(!d) return;

    const title = document.getElementById('mdSheetTitle');
    if(title) title.textContent = `Editar dívida · ${d.name}`;

    const body = document.getElementById('mdSheetBody');
    if(!body) return;

    const inst = debtInstallments(d);
    const instVal = debtInstallmentValue(d);
    const currentReason = myDebtReasonKey(d);

    body.innerHTML = `
      <form id="mdEditForm" style="display:grid;gap:10px;padding:4px 0">
        <div class="sheetField">
          <label class="mini">Categoria</label>
          <div class="sheetPills" id="mdEditReasonPills">
            <button type="button" class="sheetPill ${currentReason==='house'?'active':''}" data-reason="house">🏠 Contas da Casa</button>
            <button type="button" class="sheetPill ${currentReason==='loan'?'active':''}" data-reason="loan">🏦 Empréstimo</button>
            <button type="button" class="sheetPill ${currentReason==='card'?'active':''}" data-reason="card">💳 Fatura / Cartão</button>
            <button type="button" class="sheetPill ${currentReason==='service'?'active':''}" data-reason="service">📱 Serviços</button>
            <button type="button" class="sheetPill ${currentReason==='other'?'active':''}" data-reason="other">📦 Outro</button>
          </div>
        </div>

        <div class="sheetField">
          <label class="mini">Para quem ou qual conta</label>
          <input id="mdEditName" type="text" maxlength="30" class="sheetInput" value="${esc(d.name)}" required />
        </div>

        <div class="dvFormRow">
          <div class="sheetField">
            <label class="mini">Valor da parcela (R$)</label>
            <input id="mdEditAmount" type="number" step="0.01" inputmode="decimal" class="sheetInput" value="${instVal}" required />
          </div>
          <div class="sheetField">
            <label class="mini">Parcelas (até 999)</label>
            <div style="position:relative;display:flex;align-items:center;">
              <input id="mdEditInstallments" type="number" min="1" max="999" step="1" inputmode="numeric" class="sheetInput dvInstInput" value="${inst}" style="padding-right:24px;text-align:center;font-weight:700;min-height:46px;" required />
              <span style="position:absolute;right:8px;font-size:0.84rem;font-weight:700;color:var(--mut);pointer-events:none;">x</span>
            </div>
          </div>
        </div>
        <div class="sheetTagChips" id="mdEditInstPresets" style="margin-top:2px;">
          <span class="mut" style="font-size:.72rem;margin-right:2px;align-self:center;">Atalhos:</span>
          ${[1,2,3,6,10,12,24,36,48,60,120].map(n => `<button type="button" class="sheetTagChip ${inst===n?'active':''}" data-inst="${n}">${n}x</button>`).join('')}
        </div>

        <div class="sheetField">
          <label class="mini">Data de vencimento</label>
          <input id="mdEditPayDate" type="date" class="sheetInput" value="${d.payDate || ''}" />
        </div>

        <div class="sheetField">
          <label class="mini">Observação</label>
          <input id="mdEditNote" type="text" maxlength="50" class="sheetInput" value="${esc(d.note || '')}" placeholder="Opcional" />
        </div>

        <button type="submit" class="btn sheetSubmitBtn" style="margin-top:6px">Salvar alterações</button>
      </form>
    `;

    const editChipsWrap = document.getElementById('mdEditInstPresets');
    const editInstInput = document.getElementById('mdEditInstallments');
    if(editChipsWrap && editInstInput){
      editChipsWrap.addEventListener('click', e => {
        const chip = e.target.closest('[data-inst]');
        if(!chip) return;
        editInstInput.value = chip.dataset.inst;
        editChipsWrap.querySelectorAll('.sheetTagChip').forEach(c => c.classList.toggle('active', c === chip));
        haptic('light');
      });
      editInstInput.addEventListener('input', () => {
        const val = parseInt(editInstInput.value || '1', 10);
        editChipsWrap.querySelectorAll('.sheetTagChip').forEach(c => c.classList.toggle('active', parseInt(c.dataset.inst, 10) === val));
      });
    }

    let editReason = currentReason;
    const pillsWrap = document.getElementById('mdEditReasonPills');
    if(pillsWrap){
      pillsWrap.addEventListener('click', e => {
        const pill = e.target.closest('[data-reason]');
        if(!pill) return;
        editReason = pill.dataset.reason;
        pillsWrap.querySelectorAll('.sheetPill').forEach(p => p.classList.toggle('active', p === pill));
        haptic('light');
      });
    }

    const editForm = document.getElementById('mdEditForm');
    if(editForm){
      editForm.addEventListener('submit', e => {
        e.preventDefault();
        const newName = txt((document.getElementById('mdEditName')||{}).value, 30);
        const newAmt = parseFloat(((document.getElementById('mdEditAmount')||{}).value || '').replace(',', '.'));
        const newInst = Math.min(999, Math.max(1, parseInt(((document.getElementById('mdEditInstallments')||{}).value || '1'), 10) || 1));
        const newPayDate = ((document.getElementById('mdEditPayDate')||{}).value || '').trim();
        const newNote = txt((document.getElementById('mdEditNote')||{}).value, 50);

        if(!newName || !Number.isFinite(newAmt) || newAmt <= 0) return;

        d.name = newName;
        d.amount = newAmt;
        d.installmentValue = newAmt;
        d.installments = newInst;
        d.payDate = newPayDate;
        d.note = newNote;
        d.reason = editReason;

        const totalPaid = (d.payments || []).reduce((s,p) => s + Number(p.value || 0), 0);
        const totalDebt = roundMoneyValue(newInst * newAmt);
        if(totalPaid >= totalDebt - 0.01){
          d.paid = true;
          d.installmentsPaid = newInst;
        } else {
          d.paid = false;
          d.installmentsPaid = newAmt > 0 ? Math.min(newInst - 1, Math.floor((totalPaid + 0.01) / newAmt)) : 0;
        }

        save(true);
        renderMyDebts();
        renderCredit();
        renderSummary();
        closeMdSheet();
        haptic('success');
        showToast('✓ Dívida atualizada!', 'ok');
      });
    }

    openMdSheet();
  }

  function handleMyDebtBoardClick(e){
    const payBtn = e.target.closest('[data-act="md-open-pay"]');
    if(payBtn){
      openMyDebtPaySheet(payBtn.dataset.mydeb);
      return;
    }
    const changeInstBtn = e.target.closest('[data-act="md-change-inst"]');
    if(changeInstBtn){
      openMyDebtChangeInstallmentsSheet(changeInstBtn.dataset.mydeb);
      return;
    }
    const menuBtn = e.target.closest('[data-act="md-menu"]');
    if(menuBtn){
      openMyDebtOptionsMenu(menuBtn.dataset.mydeb);
      return;
    }
    const timelineBtn = e.target.closest('[data-act="md-timeline"]');
    if(timelineBtn){
      openCreditorTimelineSheet(timelineBtn.dataset.creditor);
      return;
    }
  }

  const myDebtListEl = document.getElementById('myDebtList');
  if(myDebtListEl) myDebtListEl.addEventListener('click', handleMyDebtBoardClick);

  // Bindings do Painel Anatômico de Dívidas e Cobranças na aba Cartões (Exclusivo João)
  if(el.ccDebtsSegmentBar){
    el.ccDebtsSegmentBar.addEventListener('click', e => {
      const btn = e.target.closest('[data-cc-debt-tab]');
      if(!btn) return;
      ui.ccDebtsTab = btn.dataset.ccDebtTab || 'myDebts';
      ui.ccDebtsExpanded = false;
      haptic('light');
      renderCreditDebtsCompact();
    });
  }
  if(el.ccDebtsQuickAddBtn){
    el.ccDebtsQuickAddBtn.addEventListener('click', () => {
      haptic('light');
      if(ui.ccDebtsTab === 'debtors'){
        currentDebtorReason = 'card';
        const reasonPills = document.getElementById('dvReasonPills');
        if(reasonPills){
          reasonPills.querySelectorAll('.sheetPill').forEach(p => p.classList.toggle('active', p.dataset.reason === 'card'));
        }
        openDvForm();
      } else {
        currentMyDebtReason = 'card';
        const mdPills = document.getElementById('mdReasonPills');
        if(mdPills){
          mdPills.querySelectorAll('.sheetPill').forEach(p => p.classList.toggle('active', p.dataset.reason === 'card'));
        }
        openMdForm();
      }
    });
  }
  if(el.ccDebtsCompactList){
    el.ccDebtsCompactList.addEventListener('click', e => {
      const toggleExpand = e.target.closest('[data-act="cc-debts-toggle-expand"]');
      if(toggleExpand){
        ui.ccDebtsExpanded = !ui.ccDebtsExpanded;
        haptic('light');
        renderCreditDebtsCompact();
        return;
      }
      const gotoDebtsBtn = e.target.closest('[data-act="cc-goto-debts"]');
      if(gotoDebtsBtn){
        const targetView = ui.ccDebtsTab === 'debtors' ? 'debtors' : 'myDebts';
        switchDebtsView(targetView);
        showPage('debts');
        haptic('light');
        return;
      }
      // Delega para os handlers originais de Minhas Dívidas e Devedores (100% compartilhado!)
      handleMyDebtBoardClick(e);
      handleDebtorBoardClick(e);
    });
  }

  let mdTouchTimer = null;
  let mdTouchMoved = false;
  if(myDebtListEl){
    myDebtListEl.addEventListener('touchstart', e => {
      const card = e.target.closest('.dvCard');
      if(!card || e.target.closest('button')) return;
      mdTouchMoved = false;
      mdTouchTimer = setTimeout(() => {
        if(!mdTouchMoved && card.dataset.mydeb){
          haptic('medium');
          openMyDebtOptionsMenu(card.dataset.mydeb);
        }
      }, 520);
    }, { passive: true });
    myDebtListEl.addEventListener('touchmove', () => { mdTouchMoved = true; if(mdTouchTimer) clearTimeout(mdTouchTimer); }, { passive: true });
    myDebtListEl.addEventListener('touchend', () => { if(mdTouchTimer) clearTimeout(mdTouchTimer); }, { passive: true });
    myDebtListEl.addEventListener('touchcancel', () => { if(mdTouchTimer) clearTimeout(mdTouchTimer); }, { passive: true });
  }

  el.goalForm.addEventListener('submit',e=>{
    e.preventDefault();
    const name=txt(el.goalName.value,36);
    const target=parseFloat((el.goalTarget.value||'').replace(',','.'));
    if(!name||!Number.isFinite(target)||target<=0) return;
    st.goals.unshift({id:id(),name,target,saved:0,tx:[]});
    st.goals=st.goals.slice(0,60);
    el.goalName.value=''; el.goalTarget.value='';
    save(true); renderGoals(); renderGoalStatement(); renderSummary();
  });

  el.goalList.addEventListener('click',e=>{
    const card=e.target.closest('[data-goal-id]'); if(!card) return;
    const goal=st.goals.find(g=>g.id===card.dataset.goalId); if(!goal) return;

    const quickAporte=e.target.dataset.goalDeposit;
    if(quickAporte){
      const amt=parseFloat(quickAporte);
      if(amt>0){
        goalMove(goal,'deposit',amt);
        haptic('success');
        showToast(`✓ Aporte de ${money(amt)} em ${goal.name}!`, 'ok');
        return;
      }
    }

    const input=card.querySelector('[data-goal-value]');
    const inputValue=input ? input.value : '';
    const raw=parseFloat((inputValue||'').replace(',','.'));
    const value=Number.isFinite(raw)?Math.abs(raw):0;

    if(e.target.matches('[data-act="goal-edit"]')){
      ui.goals[goal.id]=!ui.goals[goal.id];
      renderGoals();
      return;
    }

    if(e.target.matches('[data-act="goal-remove"]')){
      if(!confirm(`Deseja realmente remover o objetivo "${goal.name}"?`)) return;
      st.goals=st.goals.filter(g=>g.id!==goal.id);
      delete ui.goals[goal.id];
      save(true); renderGoals(); renderGoalStatement(); renderSummary();
      return;
    }

    if(value<=0) return;
    if(e.target.matches('[data-act="goal-deposit"]')) goalMove(goal,'deposit',value);
    if(e.target.matches('[data-act="goal-withdraw"]')) goalMove(goal,'withdraw',value);
    if(e.target.matches('[data-act="goal-yield"]')) goalMove(goal,'yield',value);

    if(input) input.value='';
  });

  if(el.copyStatementBtn){
    el.copyStatementBtn.addEventListener('click',copyStatementSummary);
  }

  if(el.statementSearchInput){
    el.statementSearchInput.addEventListener('input',e=>{
      ui.statementSearch=e.target.value||'';
      renderUnifiedStatement();
    });
  }

  if(el.statementFeedFilters){
    el.statementFeedFilters.addEventListener('click',e=>{
      const chip=e.target.closest('[data-stmt-filter]'); if(!chip) return;
      ui.statementFilter=chip.dataset.stmtFilter;
      el.statementFeedFilters.querySelectorAll('.filterChip').forEach(c=>c.classList.toggle('active',c===chip));
      haptic('light');
      renderUnifiedStatement();
    });
  }

  el.goalList.addEventListener('input',e=>{
    const card=e.target.closest('[data-goal-id]'); if(!card) return;
    const goal=st.goals.find(g=>g.id===card.dataset.goalId); if(!goal) return;
    if(e.target.matches('[data-f="goal-name"]')) goal.name=txt(e.target.value,36);
    if(e.target.matches('[data-f="goal-target"]')){
      const t=parseFloat((e.target.value||'').replace(',','.'));
      if(Number.isFinite(t)&&t>0) goal.target=t;
    }
    save(); renderGoalStatement(); renderSummary();
  });

  el.statementPage.addEventListener('click',e=>{
    const toggle=e.target.closest('[data-statement-toggle]');
    if(toggle){
      const section=toggle.getAttribute('data-statement-toggle');
      if(!Object.prototype.hasOwnProperty.call(ui.statement,section)) return;
      ui.statement[section]=!ui.statement[section];
      if(!ui.statement[section] && ui.statementEditor && ui.statementEditor.section===section){
        ui.statementEditor=null;
      }
      renderAll();
      return;
    }

    const editBtn=e.target.closest('[data-tx-edit]');
    if(editBtn){
      ui.statementEditor={
        section:editBtn.getAttribute('data-statement-section')||'',
        source:editBtn.getAttribute('data-source')||'',
        txId:editBtn.getAttribute('data-tx-edit')||'',
        goalId:editBtn.getAttribute('data-goal-id')||''
      };
      renderAll();
      return;
    }

    const cancelBtn=e.target.closest('[data-tx-cancel]');
    if(cancelBtn){
      ui.statementEditor=null;
      renderAll();
      return;
    }

    const saveBtn=e.target.closest('[data-tx-save]');
    if(saveBtn){
      saveStatementEdit(
        saveBtn.getAttribute('data-statement-section')||'',
        saveBtn.getAttribute('data-source')||'',
        saveBtn.getAttribute('data-tx-save')||'',
        saveBtn.getAttribute('data-goal-id')||'',
        saveBtn
      );
      return;
    }

    const removeBtn=e.target.closest('[data-tx-del]');
    if(!removeBtn) return;
    removeStatementTransaction(
      removeBtn.getAttribute('data-source'),
      removeBtn.getAttribute('data-tx-del'),
      removeBtn.getAttribute('data-goal-id') || ''
    );
  });
}


// === GESTÃO DE INVESTIMENTOS ===
function formatCompactMoney(val){
  const num = Number(val) || 0;
  if(num === 0) return 'R$ 0';
  if(Math.abs(num) >= 1000000){
    const m = (num / 1000000);
    return `${m % 1 === 0 ? m.toFixed(0) : m.toFixed(1)}M`;
  }
  if(Math.abs(num) >= 1000){
    const k = (num / 1000);
    return `${k % 1 === 0 ? k.toFixed(0) : k.toFixed(1)}k`;
  }
  return money(num);
}

function ensureInvestState(){
  if(!st.investments || typeof st.investments !== 'object'){
    st.investments = { total: 0, history: [] };
  }
  if(!Array.isArray(st.investments.history)){
    st.investments.history = [];
  }
}

function renderInvestments(){
  ensureInvestState();
  const total = Number(st.investments.total || 0);
  if(el.investTotalDisplay){
    el.investTotalDisplay.textContent = money(total);
  }
  
  if(!el.investHistoryList) return;
  const list = st.investments.history || [];
  if(list.length === 0){
    el.investHistoryList.innerHTML = `
      <div class="ft-empty-note">
        <span class="emoji">📈</span>
        <div>Nenhum aporte ou resgate registrado ainda. Use os botões acima para definir seu saldo ou registrar aportes.</div>
      </div>
    `;
    return;
  }
  
  el.investHistoryList.innerHTML = list.slice().reverse().map((item, idx) => {
    const isAdd = item.type === 'add';
    const isSet = item.type === 'set';
    const color = isAdd ? '#00e5ff' : (isSet ? '#00e5ff' : '#ff7d8d');
    const badge = isAdd ? '+ Aporte' : (isSet ? 'Saldo Definido' : '- Resgate');
    const d = item.at ? new Date(item.at).toLocaleDateString('pt-BR') : '';
    const originalIdx = (list.length - 1) - idx;
    return `
      <div class="ft-cat-card" style="margin-bottom:8px;position:relative;">
        <div class="ft-cat-icon" style="background:${color}20; color:${color}; border:1px solid ${color}35;">📈</div>
        <div class="ft-cat-body">
          <div class="ft-cat-label">${safe(item.note || badge)}</div>
          <span style="font-size:.72rem;color:var(--mut);">${d} • Saldo após: ${money(item.balanceAfter)}</span>
        </div>
        <div class="ft-cat-values" style="display:flex;flex-direction:row;align-items:center;gap:10px;">
          <div style="text-align:right;">
            <strong style="color:${color};display:block;">${isAdd ? '+' : (isSet ? '' : '-')}${money(item.value)}</strong>
            <span style="color:${color};font-weight:700;font-size:.7rem;">${badge}</span>
          </div>
          <button type="button" class="iconBtn" style="width:28px;height:28px;padding:0;color:var(--d);opacity:.7;" onclick="deleteInvestHistoryItem(${originalIdx})" title="Excluir movimentação">✕</button>
        </div>
      </div>
    `;
  }).join('');
}

let currentInvestFormMode = 'set'; // 'set', 'add', 'sub'

function deleteInvestHistoryItem(idx){
  ensureInvestState();
  const list = st.investments.history || [];
  if(idx < 0 || idx >= list.length) return;
  const item = list[idx];
  
  if(confirm(`Deseja remover "${item.note || item.type}" de ${money(item.value)}?`)){
    // Reverter o efeito se for add ou sub
    const oldTotal = Number(st.investments.total || 0);
    if(item.type === 'add'){
      st.investments.total = Math.max(0, oldTotal - item.value);
    } else if(item.type === 'sub'){
      st.investments.total = oldTotal + item.value;
    }
    list.splice(idx, 1);
    save();
    renderHero();
    renderInvestments();
    showToast('Movimentação removida!', 'ok');
  }
}

function updateInvestFormPreview(){
  const formVal = document.getElementById('investFormValue');
  const preview = document.getElementById('investFormPreview');
  const sign = document.getElementById('investFormSign');
  if(!formVal || !preview || !sign) return;
  
  const val = Number(formVal.value) || 0;
  const cur = Number((st.investments && st.investments.total) || 0);
  
  if(currentInvestFormMode === 'set'){
    sign.textContent = '=';
    sign.style.color = '#00e5ff';
    if(val > 0){
      preview.innerHTML = `Saldo será definido para <strong style="color:#00e5ff;">${money(val)}</strong>`;
    } else {
      preview.textContent = 'Digite o saldo total atualizado';
    }
  } else if(currentInvestFormMode === 'add'){
    sign.textContent = '+';
    sign.style.color = '#00e5ff';
    if(val > 0){
      const next = cur + val;
      preview.innerHTML = `Soma: ${money(cur)} + ${money(val)} = <strong style="color:#00e5ff;">${money(next)}</strong>`;
    } else {
      preview.textContent = 'Digite o valor a ser somado ao saldo investido';
    }
  } else if(currentInvestFormMode === 'sub'){
    sign.textContent = '-';
    sign.style.color = '#ff7d8d';
    if(val > 0){
      const next = Math.max(0, cur - val);
      preview.innerHTML = `Subtrai: ${money(cur)} - ${money(val)} = <strong style="color:#ff7d8d;">${money(next)}</strong>`;
    } else {
      preview.textContent = 'Digite o valor a ser subtraído do saldo investido';
    }
  }
}

function initInvestBindings(){
  ensureInvestState();
  
  // Alternar formato no Hero Box
  const box = document.getElementById('heroInvestBox');
  if(box){
    box.addEventListener('click', () => {
      ui.investExpanded = !ui.investExpanded;
      renderHero();
      haptic('light');
    });
  }
  
  // Botões de Ação
  const setBtn = document.getElementById('investOpenSetBtn');
  const addBtn = document.getElementById('investOpenAddBtn');
  const subBtn = document.getElementById('investOpenSubBtn');
  const formBox = document.getElementById('investFormBox');
  const formTitle = document.getElementById('investFormTitle');
  const formVal = document.getElementById('investFormValue');
  const formNote = document.getElementById('investFormNote');
  const saveBtn = document.getElementById('investFormSaveBtn');
  const cancelBtn = document.getElementById('investFormCancelBtn');
  
  const openForm = (mode, title, ph) => {
    currentInvestFormMode = mode;
    if(formTitle) formTitle.textContent = title;
    if(formVal) { formVal.value = ''; formVal.placeholder = ph; formVal.focus(); }
    if(formNote) formNote.value = '';
    if(formBox) formBox.style.display = 'block';
    updateInvestFormPreview();
  };
  
  if(formVal) {
    formVal.addEventListener('input', updateInvestFormPreview);
  }
  
  if(setBtn) setBtn.addEventListener('click', () => openForm('set', 'Definir Saldo Total Investido', 'Valor total (ex: 21000)'));
  if(addBtn) addBtn.addEventListener('click', () => openForm('add', 'Registrar Novo Aporte (+)', 'Valor do aporte (ex: 500)'));
  if(subBtn) subBtn.addEventListener('click', () => openForm('sub', 'Registrar Resgate (-)', 'Valor do resgate (ex: 1000)'));
  
  if(cancelBtn) cancelBtn.addEventListener('click', () => {
    if(formBox) formBox.style.display = 'none';
  });
  
  if(saveBtn) saveBtn.addEventListener('click', () => {
    const val = Number(formVal.value) || 0;
    if(val <= 0){
      showToast('Informe um valor válido maior que zero', 'err');
      return;
    }
    const note = (formNote.value || '').trim();
    let oldTotal = Number(st.investments.total || 0);
    let newTotal = oldTotal;
    
    if(currentInvestFormMode === 'set'){
      newTotal = val;
    } else if(currentInvestFormMode === 'add'){
      newTotal = oldTotal + val;
    } else if(currentInvestFormMode === 'sub'){
      newTotal = Math.max(0, oldTotal - val);
    }
    
    st.investments.total = newTotal;
    st.investments.history.push({
      type: currentInvestFormMode,
      value: val,
      balanceAfter: newTotal,
      note: note || (currentInvestFormMode === 'set' ? 'Ajuste de Saldo' : (currentInvestFormMode === 'add' ? 'Aporte' : 'Resgate')),
      at: new Date().toISOString()
    });
    
    if(formBox) formBox.style.display = 'none';
    save();
    renderHero();
    renderInvestments();
    showToast(`Saldo investido atualizado: ${money(newTotal)}!`, 'ok');
    haptic('medium');
  });
}


function renderHistory(){
  if(!el.hist) return; if(el.hist) el.hist.innerHTML=''; }
function renderFoodStatement(){
  if(!el.foodStmt) return; if(el.foodStmt) el.foodStmt.innerHTML=''; }
function renderFiveDayStatement(){
  if(!el.last5Stmt) return; if(el.last5Stmt) el.last5Stmt.innerHTML=''; }
function renderGoalStatement(){
  if(!el.goalStmt) return; if(el.goalStmt) el.goalStmt.innerHTML=''; }
function renderRoutineTimeline(){
  if(!el.routineLog) return; if(el.routineLog) el.routineLog.innerHTML=''; }

function renderAll(){
  renderInvestments();renderPrivacyToggle();renderPage();renderProfile();renderHabits();renderAchievements();renderFocusSession();refreshGame();renderFinance();renderCredit();renderDebtors();renderMyDebts();renderGoals();renderGoalStatement();renderStatementControls();renderRoutineTimeline();renderSummary();renderPublishStatus();renderDesktopCodeBackupStatus();renderUnifiedStatement();if(typeof switchDebtsView==='function')switchDebtsView(ui.debtsView||'debtors');}
function showPage(page){
  if(page==='goals') page='home';
  ui.page=['home','credit','invest','debts','statement'].includes(page)?page:'home';
  renderPage();
  if(ui.page==='debts' && typeof switchDebtsView==='function'){
    switchDebtsView(ui.debtsView || 'debtors');
  }
  syncHash(ui.page);
  scrollTopSafe();
}
function renderPage(){
  setVisible(el.homePage, ui.page==='home');
  setVisible(el.routinePage, false);
  setVisible(el.creditPage, ui.page==='credit');
  setVisible(el.investPage, ui.page==='invest');
  setVisible(el.debtsPage, ui.page==='debts');
  setVisible(el.goalsPage, false);
  setVisible(el.statementPage, ui.page==='statement');
  for(var i=0;i<el.navBtns.length;i++){
    setActive(el.navBtns[i], el.navBtns[i].getAttribute('data-page')===ui.page);
  }
  if(ui.page==='statement') renderUnifiedStatement();
}
function renderProfile(){
  el.app.textContent=st.appName;
}

function renderFocusHabitOptions(){
  const opts=st.habits.map(h=>`<option value="${h.id}">${safe(h.name)}</option>`).join('');
  el.focusHabitSelect.innerHTML=opts||'<option value="">Sem hábitos cadastrados</option>';
  if(st.focusSession.habitId && st.habits.some(h=>h.id===st.focusSession.habitId)){
    el.focusHabitSelect.value=st.focusSession.habitId;
  } else {
    st.focusSession.habitId=st.habits[0] ? st.habits[0].id : '';
    el.focusHabitSelect.value=st.focusSession.habitId;
  }
}

function renderFocusSession(){
  st.focusSession=Object.assign({},DEF.focusSession,st.focusSession||{});
  const sec=Math.max(0,parseInt(st.focusSession.secondsLeft||0,10));
  const mm=String(Math.floor(sec/60)).padStart(2,'0');
  const ss=String(sec%60).padStart(2,'0');
  el.focusClock.textContent=`${mm}:${ss}`;
  const habit=st.habits.find(h=>h.id===st.focusSession.habitId);
  const name=habit?habit.name:'hábito';
  el.focusStatus.textContent=st.focusSession.running?`Sessão ativa: ${name}`:`Pronto para focar em: ${name}`;
  updateZenDisplay();
}

function startFocusSession(){
  if(!st.habits.length){el.focusStatus.textContent='Cadastre um hábito antes de iniciar sessão.'; return;}
  const min=Math.min(180,Math.max(1,parseInt(el.focusMinutesInput.value||'25',10)));
  if(!st.focusSession.secondsLeft||st.focusSession.secondsLeft<=0||!st.focusSession.running){
    st.focusSession.secondsLeft=min*60;
  }
  st.focusSession.habitId=el.focusHabitSelect.value||st.habits[0].id;
  st.focusSession.running=true;
  if(focusTick) clearInterval(focusTick);
  focusTick=setInterval(tickFocusSession,1000);
  save(); renderFocusSession();
}

function pauseFocusSession(){
  st.focusSession.running=false;
  if(focusTick){clearInterval(focusTick); focusTick=null;}
  save(); renderFocusSession();
}

function resetFocusSession(){
  if(focusTick){clearInterval(focusTick); focusTick=null;}
  const min=Math.min(180,Math.max(1,parseInt(el.focusMinutesInput.value||'25',10)));
  st.focusSession.running=false;
  st.focusSession.secondsLeft=min*60;
  save(); renderFocusSession();
}

function tickFocusSession(){
  if(!st.focusSession.running) return;
  st.focusSession.secondsLeft=Math.max(0,(st.focusSession.secondsLeft||0)-1);
  if(st.focusSession.secondsLeft<=0){
    completeFocusSession();
    return;
  }
  renderFocusSession();
}

function completeFocusSession(){
  pauseFocusSession();
  const habit=st.habits.find(h=>h.id===st.focusSession.habitId);
  if(habit){
    st.xp=Math.max(0,st.xp+10);
    const skill=habit.skillTag||detectSkill(habit.name);
    adjustSkillXp(skill,10);
    pushRoutineLog('done',{name:`Sprint: ${habit.name}`});
  }
  const min=Math.min(180,Math.max(1,parseInt(el.focusMinutesInput.value||'25',10)));
  st.focusSession.secondsLeft=min*60;
  save(); refreshGame();
  el.focusStatus.textContent='Sprint concluído. XP e skill adicionados.';
}

function renderCharts(){
  drawRoutineChart();
  drawFinanceChart();
}

function drawRoutineChart(){
  if(!el.routineChart) return;
  const ctx=el.routineChart.getContext('2d');
  const days=last7DayKeys();
  const values=days.map(k=>{
    const stat = st.dailyStats && st.dailyStats[k] ? st.dailyStats[k] : {};
    return Math.max(0,Math.min(100,Number(stat.percent)||0));
  });
  drawBarChart(ctx,days.map(k=>k.slice(8,10)+'/'+k.slice(5,7)),values,100,'#ff2a55');
}

function getFinancePeriodDays(period){
  const now=new Date();
  now.setHours(0,0,0,0);
  const out=[];
  if(period==='month'){
    const year=now.getFullYear(), month=now.getMonth(), currentDay=now.getDate();
    for(let day=1; day<=currentDay; day++){
      const d=new Date(year, month, day);
      out.push(dateKey(d));
    }
  } else if(period==='all'){
    for(let i=29; i>=0; i--){
      const d=new Date(now);
      d.setDate(now.getDate()-i);
      out.push(dateKey(d));
    }
  } else {
    return last7DayKeys();
  }
  return out;
}

function drawFinanceChart(){
  if(!el.financeChart) return;
  const ctx=el.financeChart.getContext('2d');
  const period=ui.financePeriod || '7d';
  const days=getFinancePeriodDays(period);
  const net=days.map(k=>dailyNetConta(k));
  const card=days.map(k=>dailyCardSpend(k));
  drawDualLineChart(ctx,days.map(k=>k.slice(8,10)+'/'+k.slice(5,7)),net,card);
}

function drawBarChart(ctx,labels,values,maxValue,color){
  const viewport=canvasViewport(ctx.canvas,260);
  if(!viewport) return;
  ctx=viewport.ctx;
  const w=viewport.w,h=viewport.h;
  ctx.fillStyle='rgba(255,255,255,.75)';
  ctx.font='11px -apple-system,BlinkMacSystemFont,sans-serif';
  const left=44,right=18,top=20,bottom=34,gw=w-left-right,gh=h-top-bottom;
  ctx.strokeStyle='rgba(255,255,255,.14)';
  for(let i=0;i<=4;i++){ const y=top+(gh*i/4); ctx.beginPath(); ctx.moveTo(left,y); ctx.lineTo(left+gw,y); ctx.stroke(); }
  const bw=gw/Math.max(1,labels.length);
  labels.forEach((lb,i)=>{
    const v=values[i]||0;
    const bh=(v/maxValue)*gh;
    const x=left+i*bw+bw*0.18;
    const y=top+gh-bh;
    ctx.fillStyle=color;
    ctx.fillRect(x,y,bw*0.64,bh);
    ctx.fillStyle='rgba(255,255,255,.78)';
    ctx.fillText(lb,x-2,top+gh+16);
  });
}

function drawDualLineChart(ctx,labels,aVals,bVals){
  const viewport=canvasViewport(ctx.canvas,260);
  if(!viewport) return;
  ctx=viewport.ctx;
  const w=viewport.w,h=viewport.h;
  const left=44,right=18,top=20,bottom=34,gw=w-left-right,gh=h-top-bottom;
  const all=aVals.concat(bVals,[0]);
  const min=Math.min(...all), max=Math.max(...all,1), span=(max-min)||1;
  ctx.strokeStyle='rgba(255,255,255,.14)';
  for(let i=0;i<=4;i++){ const y=top+(gh*i/4); ctx.beginPath(); ctx.moveTo(left,y); ctx.lineTo(left+gw,y); ctx.stroke(); }

  const drawSeries=(vals,color)=>{
    ctx.strokeStyle=color; ctx.lineWidth=2; ctx.beginPath();
    vals.forEach((v,i)=>{
      const x=left+(gw*(i/(vals.length-1||1)));
      const y=top+gh-((v-min)/span)*gh;
      if(i===0) ctx.moveTo(x,y); else ctx.lineTo(x,y);
    });
    ctx.stroke();
  };
  drawSeries(aVals,'#ff2a55');
  drawSeries(bVals,'#ffb341');
  ctx.fillStyle='rgba(255,255,255,.78)';
  ctx.font='11px -apple-system,BlinkMacSystemFont,sans-serif';
  const step=labels.length>18?4:labels.length>9?2:1;
  labels.forEach((lb,i)=>{
    if(i%step===0 || i===labels.length-1){
      const x=left+(gw*(i/(labels.length-1||1)));
      ctx.fillText(lb,x-14,top+gh+16);
    }
  });
}



function creditExpenseBreakdown(monthKey){
  const activeCard = getActiveCreditObj();
  return buildCategoryBreakdown(
    (activeCard.tx||[])
      .filter(t=>t.type==='expense'&&(!monthKey||monthKeyFromValue(t.at)===monthKey))
      .map(t=>({value:Number(t.value)||0,label:t.category||t.desc,key:t.categoryKey})),
    ['#ff2a55','#00e5ff','#26c8ff','#2f89ff','#ffd447','#ff9a3c','#ff6f4e','#ff5f70','#d96cff','#8f7cff','#5cf2ff','#38bdf8'],
    'Sem categoria'
  );
}
function creditExpenseMonths(){
  const activeCard = getActiveCreditObj();
  const unique=new Set(
    (activeCard.tx||[])
      .filter(t=>t.type==='expense'&&(Number(t.value)||0)>0)
      .map(t=>monthKeyFromValue(t.at))
      .filter(Boolean)
  );
  const months=Array.from(unique);
  months.sort((a,b)=>a===b?0:(a<b?1:-1));
  return months.length?months:[currentMonthKey()];
}
function creditChartMonths(){
  const activeCard = getActiveCreditObj();
  const creditMonths=(activeCard.tx||[]).map(t=>monthKeyFromValue(t.at)).filter(Boolean);
  const chosen=String(ui.creditChartMonth||'').trim();
  const current=currentMonthKey();
  const rawKeys=creditMonths.concat([chosen,current]).filter(Boolean);
  const validKeys=rawKeys.filter(key=>monthIndexFromKey(key)>=0).sort((a,b)=>monthIndexFromKey(a)-monthIndexFromKey(b));
  const startKey=validKeys[0]||current;
  const baseEnd=validKeys[validKeys.length-1]||current;
  const futureEnd=shiftMonthKey(current,6);
  const endKey=monthIndexFromKey(baseEnd)>monthIndexFromKey(futureEnd)?baseEnd:futureEnd;
  const months=[];
  for(let key=startKey; monthIndexFromKey(key)<=monthIndexFromKey(endKey); key=shiftMonthKey(key,1)){
    months.push(key);
  }
  return months;
}
function creditChartMonthHasData(monthKey){
  const activeCard = getActiveCreditObj();
  return (activeCard.tx||[]).some(t=>t.type==='expense'&&monthKeyFromValue(t.at)===monthKey&&(Number(t.value)||0)>0);
}
function setCreditChartMonth(key){
  const normalized=/^\d{4}-\d{2}$/.test(String(key||''))?String(key):currentMonthKey();
  ui.creditChartMonth=normalized;
  if(el.ccChartMonth) el.ccChartMonth.value=normalized;
  renderCreditDescChart();
}
function shiftCreditChartMonthSelection(offset){
  const months=creditChartMonths();
  const active=creditExpenseMonthKey();
  const currentIndex=Math.max(0,months.indexOf(active));
  const nextIndex=Math.min(months.length-1,Math.max(0,currentIndex+Number(offset||0)));
  setCreditChartMonth(months[nextIndex]||active);
}
function resetCreditChartMonth(){
  const targetMonth=creditExpenseMonthKey();
  if(!targetMonth||!creditChartMonthHasData(targetMonth)){
    showToast('Não há gastos do cartão nesse mês para zerar.','warn');
    return;
  }
  const monthLabelText=monthLabelFromKey(targetMonth);
  const ok=window.confirm(`Zerar ${monthLabelText}? Isso remove os gastos do cartão desse mês do gráfico e recalcula a fatura.`);
  if(!ok) return;
  const activeCard = getActiveCreditObj();
  activeCard.tx=(activeCard.tx||[]).filter(t=>!(t.type==='expense'&&monthKeyFromValue(t.at)===targetMonth));
  recomputeCreditState();
  save(true);
  renderCredit();
  renderSummary();
}
function syncCreditExpenseMonthPicker(){
  if(!el.ccChartMonth) return;
  const months=creditChartMonths();
  const currentValue=creditExpenseMonthKey();
  el.ccChartMonth.innerHTML=months.map(key=>`<option value="${esc(key)}">${safe(monthLabelFromKey(key))}</option>`).join('');
  el.ccChartMonth.value=months.includes(currentValue)?currentValue:months[0];
  if(el.ccChartPrev){
    const idx=months.indexOf(currentValue);
    el.ccChartPrev.disabled=idx<=0;
  }
  if(el.ccChartNext){
    const idx=months.indexOf(currentValue);
    el.ccChartNext.disabled=idx<0||idx>=months.length-1;
  }
  if(el.ccChartReset){
    el.ccChartReset.disabled=!creditChartMonthHasData(currentValue);
  }
}
function monthIndexFromKey(key){
  if(!/^\d{4}-\d{2}$/.test(key||'')) return -1;
  const [year,month]=key.split('-').map(Number);
  if(!year||!month||month<1||month>12) return -1;
  return year*12+(month-1);
}
function shiftMonthKey(key,offset){
  if(!/^\d{4}-\d{2}$/.test(key||'')) return '';
  const [year,month]=key.split('-').map(Number);
  const d=new Date(year,month-1+Number(offset||0),1);
  return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}`;
}
function archiveTimelineStartKey(items,getMonthKey){
  const fallback=`${today().slice(0,4)}-04`;
  const keys=(items||[]).map(item=>getMonthKey(item)).filter(Boolean).sort((a,b)=>monthIndexFromKey(a)-monthIndexFromKey(b));
  if(keys.length&&monthIndexFromKey(keys[0])>=0&&monthIndexFromKey(keys[0])<monthIndexFromKey(fallback)) return keys[0];
  return fallback;
}
function buildArchiveMonthGroups(items,getMonthKey,getValue,count){
  const rows=Array.isArray(items)?items.slice():[];
  const startKey=archiveTimelineStartKey(rows,getMonthKey);
  const grouped={};
  rows.forEach(item=>{
    const key=getMonthKey(item)||'sem-mes';
    if(!grouped[key]) grouped[key]={key,label:key==='sem-mes'?'Sem mês definido':monthLabelFromKey(key),items:[],total:0};
    grouped[key].items.push(item);
    grouped[key].total=roundMoneyValue(grouped[key].total+(Number(getValue(item))||0));
  });
  const existingKeys=Object.keys(grouped).filter(key=>key!=='sem-mes').sort((a,b)=>monthIndexFromKey(a)-monthIndexFromKey(b));
  const defaultEnd=shiftMonthKey(startKey,Math.max(0,(count||24)-1));
  const lastExisting=existingKeys.length?existingKeys[existingKeys.length-1]:startKey;
  const endKey=monthIndexFromKey(lastExisting)>monthIndexFromKey(defaultEnd)?lastExisting:defaultEnd;
  const groups=[];
  for(let key=startKey; monthIndexFromKey(key)<=monthIndexFromKey(endKey); key=shiftMonthKey(key,1)){
    groups.push(grouped[key]||{key,label:monthLabelFromKey(key),items:[],total:0});
  }
  if(grouped['sem-mes']) groups.push(grouped['sem-mes']);
  return groups;
}
function buildArchiveMonthGroupsUsedOnly(items,getMonthKey,getValue){
  const rows=Array.isArray(items)?items.slice():[];
  const grouped={};
  rows.forEach(item=>{
    const key=getMonthKey(item)||'sem-mes';
    if(!grouped[key]) grouped[key]={key,label:key==='sem-mes'?'Sem mês definido':monthLabelFromKey(key),items:[],total:0};
    grouped[key].items.push(item);
    grouped[key].total=roundMoneyValue(grouped[key].total+(Number(getValue(item))||0));
  });
  return Object.values(grouped).sort((a,b)=>{
    if(a.key==='sem-mes') return 1;
    if(b.key==='sem-mes') return -1;
    return monthIndexFromKey(a.key)-monthIndexFromKey(b.key);
  });
}

function accountOutRows(){
  const rows=[];
  (st.tx||[]).forEach(t=>{
    if(t.account!=='conta') return;
    const d=t.at?new Date(t.at):null;
    if(!d||isNaN(d.getTime())) return;
    let v=0;
    if(t.type==='out') v=Number(t.value)||0;
    else if(t.type==='set'){const diff=(Number(t.value)||0)-(Number(t.prev)||0); if(diff<0) v=Math.abs(diff);}
    if(v>0) rows.push({value:v,date:d,label:t.category||t.note,key:t.categoryKey,note:t.note||''});
  });
  return rows;
}
function spxDayKey(d){return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');}
function spxMonthKey(d){return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0');}
function spxEmoji(label){
  const k=String(label||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
  const map=[
    [/mercad|supermerc|feira|atacad|hortifruti|acougue/,'🛒'],
    [/uber|\b99\b|taxi|transporte|onibus|metro|gasolina|combust|posto|estaciona|pedagio|carro/,'🚗'],
    [/ifood|lanche|restaur|comida|pizza|burger|hamburg|almoco|janta|delivery|padaria|cafe|acai|sushi/,'🍔'],
    [/aluguel|condominio|casa|luz|energia|agua|internet|\bgas\b|celular|telefone/,'🏠'],
    [/farmac|remedio|saude|medic|consulta|academia|dentista/,'💊'],
    [/assinatura|netflix|spotify|streaming|prime|youtube|icloud|disney/,'📺'],
    [/roupa|loja|shopping|tenis|presente/,'🛍️'],
    [/\bbar\b|cerveja|bebida|festa|role|lazer|cinema|show|balada/,'🎉'],
    [/cartao|fatura|amex|credito/,'💳'],
    [/divida|emprest|parcela|boleto/,'🧾'],
    [/tabac|seda|cigarro|erva|weed|head ?shop/,'🌿'],
    [/pix|transfer|ted|saque/,'💸'],
    [/pet|racao|veterin/,'🐾'],
    [/curso|livro|escola|faculdade|estudo/,'📚'],
    [/outras/,'📦']
  ];
  for(const [re,ic] of map){ if(re.test(k)) return ic; }
  return '💰';
}


function accountOutflowBreakdown(period){
  const targetPeriod=period || ui.accountFlowPeriod || 'all';
  const currentMonth=currentMonthKey();
  const start7d=lastDaysStart(7);
  const rows=[];
  (st.tx||[]).forEach(t=>{
    if(t.account!=='conta') return;
    if(targetPeriod==='month'){
      if(monthKeyFromValue(t.at)!==currentMonth) return;
    }else if(targetPeriod==='7d'){
      const txDate=t.at?new Date(t.at):null;
      if(!txDate||txDate<start7d) return;
    }
    if(t.type==='out'){
      rows.push({value:Number(t.value)||0,label:t.category||t.note,key:t.categoryKey});
      return;
    }
    if(t.type==='set'){
      const diff=(Number(t.value)||0)-(Number(t.prev)||0);
      if(diff<0) rows.push({value:Math.abs(diff),label:t.category||t.note,key:t.categoryKey});
    }
  });
  return buildCategoryBreakdown(
    rows,
    ['#26c8ff','#4de7ff','#ff2a55','#2f89ff','#7bc0ff','#ffd447','#ff9a3c','#ff6f4e','#d96cff','#8f7cff','#5cf2ff','#38bdf8'],
    'Sem categoria'
  );
}

function buildCategoryBreakdown(items,colors,fallback){
  const genericLabels=new Set(['sem categoria','adicionar','entrada','saida','deposito','retirada','gasto rapido','reserva cartao','ajuste manual','ajuste']);
  const grouped={};
  (items||[]).forEach(item=>{
    const value=Math.abs(Number(item && item.value)||0);
    if(value<=0) return;
    const rawLabel=item && (item.key||item.label);
    const meta=categoryMeta(rawLabel,fallback);
    const safeKey=normalizeCategoryKey(meta.key||meta.label);
    const normalizedLabel=genericLabels.has(safeKey)?categoryMeta(fallback,fallback).label:meta.label;
    const key=item && item.key ? normalizeCategoryKey(item.key) : meta.key;
    if(!grouped[key]) grouped[key]={label:normalizedLabel,value:0};
    grouped[key].value += value;
  });
  const total=Object.values(grouped).reduce((sum,item)=>sum+item.value,0);
  return Object.values(grouped)
    .sort((a,b)=>b.value-a.value)
    .map((item,index)=>Object.assign(item,{color:colors[index%colors.length],pct:total?Math.round((item.value/total)*100):0,rank:index+1}));
}

function compressBreakdown(data,maxItems,label){
  const items=Array.isArray(data)?data.slice():[];
  if(items.length<=maxItems) return items;
  const head=items.slice(0,maxItems-1);
  const tail=items.slice(maxItems-1);
  const othersValue=tail.reduce((sum,item)=>sum+(Number(item.value)||0),0);
  if(othersValue>0){
    head.push({label:label||'Outros',value:othersValue,color:'#74878a',pct:0,rank:maxItems});
  }
  const total=head.reduce((sum,item)=>sum+(Number(item.value)||0),0);
  return head.map((item,index)=>Object.assign({},item,{pct:total?Math.round(((Number(item.value)||0)/total)*100):0,rank:index+1}));
}

function canvasViewport(canvas,minSize){
  if(!canvas||!canvas.getContext) return null;
  const rect=canvas.getBoundingClientRect();
  const displayWidth=Math.max(minSize||220,Math.round(rect.width||canvas.clientWidth||canvas.width||minSize||220));
  const displayHeight=Math.max(minSize||220,Math.round(rect.height||canvas.clientHeight||canvas.height||minSize||220));
  const dpr=Math.max(1,Math.min(2,window.devicePixelRatio||1));
  const renderWidth=Math.round(displayWidth*dpr);
  const renderHeight=Math.round(displayHeight*dpr);
  if(canvas.width!==renderWidth||canvas.height!==renderHeight){
    canvas.width=renderWidth;
    canvas.height=renderHeight;
  }
  const ctx=canvas.getContext('2d');
  ctx.setTransform(dpr,0,0,dpr,0,0);
  ctx.clearRect(0,0,displayWidth,displayHeight);
  return {ctx,w:displayWidth,h:displayHeight};
}





// === GERADOR DE GRÁFICO FINTECH MODERNO ===
function generateCurveSVG(points, width, height, strokeColor, fillGradientId) {
  if (!points || points.length === 0) points = [0, 0, 0, 0, 0, 0, 0];
  const pData = points.length === 1 ? [points[0], points[0]] : points;
  const max = Math.max(...pData) || 1;
  const padTop = 20, padBot = 24;
  const innerW = width;
  const innerH = height - padTop - padBot;
  
  const coords = pData.map((val, i) => {
    const x = (i / (pData.length - 1)) * innerW;
    const y = padTop + innerH - (val / max) * innerH;
    return { x: Math.round(x * 10) / 10, y: Math.round(y * 10) / 10, val };
  });
  
  // Linha curva ou reta suave
  let d = `M ${coords[0].x},${coords[0].y}`;
  for (let i = 0; i < coords.length - 1; i++) {
    const cp1x = (coords[i].x + (coords[i+1].x - coords[i].x) / 2).toFixed(1);
    const cp2x = cp1x;
    d += ` C ${cp1x},${coords[i].y.toFixed(1)} ${cp2x},${coords[i+1].y.toFixed(1)} ${coords[i+1].x.toFixed(1)},${coords[i+1].y.toFixed(1)}`;
  }
  
  const areaD = `${d} L ${width},${height - 10} L 0,${height - 10} Z`;
  
  // Linhas de grid sutis de fundo
  const gridY1 = padTop + innerH * 0.25;
  const gridY2 = padTop + innerH * 0.75;
  const gridBase = padTop + innerH;
  
  const isAllZero = pData.every(v => v === 0);
  const strokeOpacity = isAllZero ? '0.45' : '1';
  const fillOpacity = isAllZero ? '0.04' : '0.28';

  const svg = `
    <svg class="ft-chart-svg" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" preserveAspectRatio="none">
      <defs>
        <linearGradient id="${fillGradientId}" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="${strokeColor}" stop-opacity="${fillOpacity}" />
          <stop offset="100%" stop-color="${strokeColor}" stop-opacity="0.0" />
        </linearGradient>
      </defs>
      <!-- Linhas de Grade -->
      <line x1="0" y1="${gridY1}" x2="${width}" y2="${gridY1}" stroke="rgba(255,255,255,0.05)" stroke-dasharray="3 3" stroke-width="1" />
      <line x1="0" y1="${gridY2}" x2="${width}" y2="${gridY2}" stroke="rgba(255,255,255,0.05)" stroke-dasharray="3 3" stroke-width="1" />
      <line x1="0" y1="${gridBase}" x2="${width}" y2="${gridBase}" stroke="rgba(255,255,255,0.08)" stroke-width="1" />
      
      <!-- Área e Linha -->
      <path d="${areaD}" fill="url(#${fillGradientId})" />
      <path d="${d}" fill="none" stroke="${strokeColor}" stroke-opacity="${strokeOpacity}" stroke-width="${isAllZero ? '2' : '3'}" stroke-linecap="round" stroke-linejoin="round" />
    </svg>
  `;
  return { svg, coords };
}

function attachChartInteraction(containerId, coords, labels) {
  const container = document.getElementById(containerId);
  if (!container) return;
  const touchArea = container.querySelector('.ft-chart-touch');
  const tooltip = container.querySelector('.ft-tooltip');
  const pointer = container.querySelector('.ft-pointer');
  const guideLine = container.querySelector('.ft-guide-line');
  if (!touchArea || !tooltip || !pointer || !guideLine) return;
  
  const update = (e) => {
    const rect = touchArea.getBoundingClientRect();
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const x = Math.max(0, Math.min(rect.width, clientX - rect.left));
    
    let closest = coords[0], minDist = Infinity, bestIdx = 0;
    coords.forEach((c, i) => {
      const px = (c.x / 100) * rect.width;
      const dist = Math.abs(px - x);
      if (dist < minDist) { minDist = dist; closest = c; bestIdx = i; }
    });
    
    const posX = (closest.x / 100) * rect.width;
    const posY = (closest.y / 100) * rect.height;
    
    pointer.style.left = posX + 'px';
    pointer.style.top = posY + 'px';
    pointer.style.opacity = '1';
    
    guideLine.style.left = posX + 'px';
    guideLine.style.opacity = '1';
    
    tooltip.innerHTML = `<small>${labels[bestIdx] || ''}</small><strong>${money(closest.val)}</strong>`;
    tooltip.style.left = posX + 'px';
    tooltip.style.top = posY + 'px';
    tooltip.style.opacity = '1';
  };
  
  const hide = () => {
    pointer.style.opacity = '0';
    guideLine.style.opacity = '0';
    tooltip.style.opacity = '0';
  };
  
  touchArea.addEventListener('mousemove', update);
  touchArea.addEventListener('touchmove', update, { passive: true });
  touchArea.addEventListener('mouseleave', hide);
  touchArea.addEventListener('touchend', hide);
}

// === RENDERIZAR SAÍDAS DA CONTA ===
function renderAccountFlowChart(){
  const period = ui.accountFlowPeriod || 'month';
  const all = accountOutRows();
  const now = new Date(), today0 = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const end = new Date(today0); end.setDate(end.getDate() + 1);
  const wd = ['Dom','Seg','Ter','Qua','Qui','Sex','Sáb'];
  const mn = ['Jan','Fev','Mar','Abr','Mai','Jun','Jul','Ago','Set','Out','Nov','Dez'];
  
  let buckets = [], start, prevStart = null, prevEnd = null, label = '', unit = 'day';
  
  if (period === '7d') {
    start = new Date(today0); start.setDate(start.getDate() - 6);
    prevStart = new Date(start); prevStart.setDate(prevStart.getDate() - 7); prevEnd = start;
    for (let i = 0; i < 7; i++) {
      const d = new Date(start); d.setDate(start.getDate() + i);
      buckets.push({ key: spxDayKey(d), label: wd[d.getDay()], tip: `${wd[d.getDay()]} (${d.getDate()}/${d.getMonth()+1})`, value: 0 });
    }
    label = 'Últimos 7 dias';
  } else if (period === 'all') {
    unit = 'month';
    start = new Date(now.getFullYear(), now.getMonth() - 5, 1);
    for (let i = 0; i < 6; i++) {
      const d = new Date(start.getFullYear(), start.getMonth() + i, 1);
      buckets.push({ key: spxMonthKey(d), label: mn[d.getMonth()], tip: `${mn[d.getMonth()]}/${d.getFullYear()}`, value: 0 });
    }
    label = 'Últimos 6 meses';
  } else {
    // Neste mês
    start = new Date(now.getFullYear(), now.getMonth(), 1);
    prevStart = new Date(now.getFullYear(), now.getMonth() - 1, 1);
    prevEnd = new Date(now.getFullYear(), now.getMonth() - 1, now.getDate() + 1);
    const lastDay = new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate();
    for (let i = 1; i <= lastDay; i++) {
      const d = new Date(now.getFullYear(), now.getMonth(), i);
      buckets.push({ key: spxDayKey(d), label: String(i), tip: `Dia ${i} de ${mn[now.getMonth()]}`, value: 0 });
    }
    label = 'Neste mês';
  }
  
  const inRange = all.filter(r => r.date >= start && r.date < end);
  const bmap = {}; buckets.forEach(b => bmap[b.key] = b);
  inRange.forEach(r => {
    const key = unit === 'month' ? spxMonthKey(r.date) : spxDayKey(r.date);
    if (bmap[key]) bmap[key].value += r.value;
  });
  
  const total = inRange.reduce((s, r) => s + r.value, 0);
  let trendHtml = '<span class="ft-badge aqua">Em dia</span>';
  
  if (prevStart && prevEnd) {
    const prev = all.filter(r => r.date >= prevStart && r.date < prevEnd).reduce((s, r) => s + r.value, 0);
    if (prev > 0) {
      const diff = Math.round(((total - prev) / prev) * 100);
      trendHtml = diff > 0 ? `<span class="ft-badge up">▲ ${diff}% vs ant.</span>` : `<span class="ft-badge down">▼ ${Math.abs(diff)}% vs ant.</span>`;
    }
  }
  
  const catColors = ['#00e5ff','#18ffff','#00b4d8','#0077b6','#7bc0ff','#38bdf8','#0284c7','#5cf2ff'];
  const cats = compressBreakdown(buildCategoryBreakdown(
    inRange.map(r => ({ value: r.value, label: r.label, key: r.key })),
    catColors, 'Sem categoria'
  ), 6, 'Outros');
  
  const wrap = document.getElementById('accountFlowLegend');
  if (!wrap) return;
  
  const color = '#00e5ff';
  const { svg, coords } = generateCurveSVG(buckets.map(b => b.value), 100, 100, color, 'grad-acc-flow');
  
  // Format display amount
  const moneyFormatted = money(total);
  const parts = moneyFormatted.split(',');
  const amountHtml = parts.length === 2 ? `${parts[0]}<span>,${parts[1]}</span>` : moneyFormatted;
  
  // Eixo labels (primeiro, meio e último para não poluir)
  const axisStart = buckets[0] ? buckets[0].label : '';
  const axisMid = buckets[Math.floor(buckets.length / 2)] ? buckets[Math.floor(buckets.length / 2)].label : '';
  const axisEnd = buckets[buckets.length - 1] ? buckets[buckets.length - 1].label : '';

  let html = `
    <div class="ft-panel">
      <div class="ft-header">
        <div>
          <div class="ft-sub">SAÍDAS · ${label.toUpperCase()}</div>
          <div class="ft-amount">${amountHtml}</div>
        </div>
        ${trendHtml}
      </div>
      
      <div class="ft-chart-wrap" id="accFlowChartWrap">
        ${svg}
        <div class="ft-guide-line"></div>
        <div class="ft-pointer" style="color:${color};"></div>
        <div class="ft-tooltip"></div>
        <div class="ft-chart-touch"></div>
      </div>
      
      <div class="ft-axis">
        <span>${axisStart}</span>
        <span>${axisMid}</span>
        <span>${axisEnd}</span>
      </div>
      
      ${cats.length > 0 ? `
        <div class="ft-categories">
          ${cats.map((c, i) => `
            <div class="ft-cat-card">
              <div class="ft-cat-icon" style="background:${c.color}20; color:${c.color}; border:1px solid ${c.color}35;">${spxEmoji(c.label)}</div>
              <div class="ft-cat-body">
                <div class="ft-cat-label">${safe(c.label)}</div>
                <div class="ft-progress-track"><div class="ft-progress-fill" style="width:${Math.max(5, c.pct)}%; background:${c.color}; box-shadow:0 0 10px ${c.color}80;"></div></div>
              </div>
              <div class="ft-cat-values">
                <strong>${money(c.value)}</strong>
                <span>${c.pct}%</span>
              </div>
            </div>
          `).join('')}
        </div>
      ` : `
        <div class="ft-empty-note">
          <span class="emoji">✨</span>
          <div>Nenhuma saída registrada em <strong>${label.toLowerCase()}</strong>. Suas despesas do extrato aparecerão detalhadas aqui.</div>
        </div>
      `}
    </div>
  `;
  
  wrap.innerHTML = html;
  
  // Sincronizar botões de filtro ativos
  const filtersEl = document.getElementById('accountFlowFilters');
  if (filtersEl) {
    filtersEl.querySelectorAll('.filterChip').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.period === period);
    });
  }
  
  setTimeout(() => attachChartInteraction('accFlowChartWrap', coords, buckets.map(b => b.tip)), 40);
}

// === RENDERIZAR GASTOS DO CARTÃO DE CRÉDITO ===
function renderCreditDescChart(){
  syncCreditExpenseMonthPicker();
  const activeMonthKey = creditExpenseMonthKey();
  const activeMonthLabel = monthLabelFromKey(activeMonthKey);
  const breakdown = creditExpenseBreakdown(activeMonthKey);
  
  const catColors = ['#b388ff','#d500f9','#f50057','#ff3d00','#ffd600','#00e5ff','#00b4d8'];
  const cats = compressBreakdown(buildCategoryBreakdown(
    breakdown.map(r => ({ value: r.value, label: r.label, key: r.label })),
    catColors, 'Sem categoria'
  ), 6, 'Outros');
  
  const total = cats.reduce((s, c) => s + c.value, 0);
  const wrap = document.getElementById('ccDescLegend');
  if (!wrap) return;
  
  if (el.ccChartMonthTag) el.ccChartMonthTag.textContent = activeMonthLabel === 'Sem mês' ? 'Todas as despesas' : `Fatura de ${activeMonthLabel}`;
  
  // Ocultar qualquer canvas antigo caso exista no DOM
  if (el.ccDescChart) el.ccDescChart.style.display = 'none';
  if (el.ccDescChart && el.ccDescChart.parentNode && el.ccDescChart.parentNode.classList && el.ccDescChart.parentNode.classList.contains('chartShell')) {
    el.ccDescChart.parentNode.style.display = 'none';
  }
  
  let buckets = [];
  const color = '#b388ff';
  const activeCard = getActiveCreditObj();
  
  if (activeMonthKey !== 'all' && activeMonthKey.includes('-')) {
    const parts = activeMonthKey.split('-');
    const y = Number(parts[0]), m = Number(parts[1]);
    const daysInMonth = new Date(y, m, 0).getDate();
    const inRange = (activeCard.tx || []).filter(x => x.type === 'expense' && monthKeyFromValue(x.at) === activeMonthKey);
    
    for (let i = 1; i <= daysInMonth; i++) {
      const dayTotal = inRange.filter(x => {
        if (!x.at) return false;
        const d = new Date(x.at);
        return d.getDate() === i;
      }).reduce((s, x) => s + Number(x.value || 0), 0);
      buckets.push({ val: dayTotal, label: String(i), tip: `Dia ${i}/${m}` });
    }
  } else {
    // Modo "Todos os meses": agrupar pelos últimos 6 meses
    const now = new Date();
    const mn = ['Jan','Fev','Mar','Abr','Mai','Jun','Jul','Ago','Set','Out','Nov','Dez'];
    for (let i = 5; i >= 0; i--) {
      const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
      const mk = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
      const mTotal = (activeCard.tx || []).filter(x => x.type === 'expense' && monthKeyFromValue(x.at) === mk)
        .reduce((s, x) => s + Number(x.value || 0), 0);
      buckets.push({ val: mTotal, label: mn[d.getMonth()], tip: `${mn[d.getMonth()]}/${d.getFullYear()}` });
    }
  }
  
  const { svg, coords } = generateCurveSVG(buckets.map(b => b.val), 100, 100, color, 'grad-cc-flow');
  
  const moneyFormatted = money(total);
  const parts = moneyFormatted.split(',');
  const amountHtml = parts.length === 2 ? `${parts[0]}<span>,${parts[1]}</span>` : moneyFormatted;
  
  const axisStart = buckets[0] ? buckets[0].label : '';
  const axisMid = buckets[Math.floor(buckets.length / 2)] ? buckets[Math.floor(buckets.length / 2)].label : '';
  const axisEnd = buckets[buckets.length - 1] ? buckets[buckets.length - 1].label : '';
  
  let html = `
    <div class="ft-panel ft-panel-credit">
      <div class="ft-header">
        <div>
          <div class="ft-sub" style="color:#b388ff;">FATURA · ${activeMonthLabel.toUpperCase()}</div>
          <div class="ft-amount">${amountHtml}</div>
        </div>
        <span class="ft-badge purple">💳 Cartão</span>
      </div>
      
      <div class="ft-chart-wrap" id="ccFlowChartWrap">
        ${svg}
        <div class="ft-guide-line"></div>
        <div class="ft-pointer" style="color:${color};"></div>
        <div class="ft-tooltip"></div>
        <div class="ft-chart-touch"></div>
      </div>
      
      <div class="ft-axis">
        <span>${axisStart}</span>
        <span>${axisMid}</span>
        <span>${axisEnd}</span>
      </div>
      
      ${cats.length > 0 ? `
        <div class="ft-categories">
          ${cats.map((c, i) => `
            <div class="ft-cat-card">
              <div class="ft-cat-icon" style="background:${c.color}20; color:${c.color}; border:1px solid ${c.color}35;">${spxEmoji(c.label)}</div>
              <div class="ft-cat-body">
                <div class="ft-cat-label">${safe(c.label)}</div>
                <div class="ft-progress-track"><div class="ft-progress-fill" style="width:${Math.max(5, c.pct)}%; background:${c.color}; box-shadow:0 0 10px ${c.color}80;"></div></div>
              </div>
              <div class="ft-cat-values">
                <strong>${money(c.value)}</strong>
                <span>${c.pct}%</span>
              </div>
            </div>
          `).join('')}
        </div>
      ` : `
        <div class="ft-empty-note">
          <span class="emoji">💳</span>
          <div>Nenhum gasto lançado nesta fatura (<strong>${safe(activeMonthLabel)}</strong>). Suas compras aparecerão aqui com evolução diária.</div>
        </div>
      `}
    </div>
  `;
  
  wrap.innerHTML = html;
  
  setTimeout(() => attachChartInteraction('ccFlowChartWrap', coords, buckets.map(b => b.tip)), 40);
}

function drawDoughnutChart(canvas,data){
  const viewport=canvasViewport(canvas,260);
  if(!viewport) return;
  const ctx=viewport.ctx;
  const w=viewport.w,h=viewport.h,cx=w/2,cy=h/2;
  const radius=Math.min(w,h)*0.34;
  const thickness=Math.max(18,Math.min(w,h)*0.14);
  const total=data.reduce((sum,item)=>sum+item.value,0);
  let start=-Math.PI/2;
  const gap=0.03;

  ctx.beginPath();
  ctx.arc(cx,cy,radius,0,Math.PI*2);
  ctx.strokeStyle='rgba(255,255,255,.08)';
  ctx.lineWidth=thickness;
  ctx.lineCap='round';
  ctx.stroke();

  data.forEach(item=>{
    const angle=total?(item.value/total)*(Math.PI*2-gap*data.length):0;
    const segmentStart=start+(gap/2);
    const end=segmentStart+angle;
    ctx.beginPath();
    ctx.arc(cx,cy,radius,segmentStart,end);
    ctx.strokeStyle=item.color;
    ctx.lineWidth=thickness;
    ctx.lineCap='round';
    ctx.shadowBlur=12;
    ctx.shadowColor=item.color;
    ctx.stroke();
    start=end+(gap/2);
  });
  ctx.shadowBlur=0;

  const innerRadius=Math.max(0,radius-(thickness/2)-12);
  ctx.beginPath();
  ctx.arc(cx,cy,innerRadius,0,Math.PI*2);
  ctx.fillStyle='rgba(6,10,8,.94)';
  ctx.fill();
  ctx.beginPath();
  ctx.arc(cx,cy,radius+(thickness/2)+8,0,Math.PI*2);
  ctx.strokeStyle='rgba(255,255,255,.05)';
  ctx.lineWidth=1;
  ctx.stroke();
}

function drawAccountHudChart(canvas,data){
  const viewport=canvasViewport(canvas,260);
  if(!viewport) return;
  const ctx=viewport.ctx;
  const w=viewport.w,h=viewport.h,cx=w/2,cy=h/2;
  const outer=Math.min(w,h)*0.345;
  const thickness=Math.max(18,Math.min(w,h)*0.15);
  const core=Math.max(0,outer-(thickness/2)-18);
  const total=data.reduce((sum,item)=>sum+item.value,0);
  let start=-Math.PI/2;
  const gap=0.032;

  const bg=ctx.createRadialGradient(cx,cy,12,cx,cy,outer+22);
  bg.addColorStop(0,'rgba(58,214,255,.1)');
  bg.addColorStop(.42,'rgba(20,38,64,.12)');
  bg.addColorStop(1,'rgba(7,11,18,0)');
  ctx.fillStyle=bg;
  ctx.fillRect(0,0,w,h);

  ctx.strokeStyle='rgba(95,176,214,.1)';
  ctx.lineWidth=1;
  [outer+14,outer*0.84,outer*0.63].forEach(radius=>{
    ctx.beginPath();
    ctx.arc(cx,cy,radius,0,Math.PI*2);
    ctx.stroke();
  });

  ctx.beginPath();
  ctx.arc(cx,cy,outer,0,Math.PI*2);
  ctx.strokeStyle='rgba(120,228,255,.08)';
  ctx.lineWidth=thickness;
  ctx.lineCap='round';
  ctx.stroke();

  data.forEach(item=>{
    const angle=total?(item.value/total)*(Math.PI*2-gap*data.length):0;
    const segmentStart=start+(gap/2);
    const segmentEnd=segmentStart+angle;
    if(segmentEnd>segmentStart+0.01){
      ctx.beginPath();
      ctx.arc(cx,cy,outer,segmentStart,segmentEnd);
      ctx.strokeStyle=item.color;
      ctx.lineWidth=thickness;
      ctx.lineCap='round';
      ctx.shadowBlur=14;
      ctx.shadowColor=item.color;
      ctx.stroke();
    }
    start=segmentEnd+(gap/2);
  });

  ctx.shadowBlur=0;
  const coreGlow=ctx.createRadialGradient(cx,cy,6,cx,cy,core+12);
  coreGlow.addColorStop(0,'rgba(125,243,255,.18)');
  coreGlow.addColorStop(.6,'rgba(16,28,48,.94)');
  coreGlow.addColorStop(1,'rgba(6,10,18,.98)');
  ctx.beginPath();
  ctx.arc(cx,cy,core,0,Math.PI*2);
  ctx.fillStyle=coreGlow;
  ctx.fill();

  ctx.beginPath();
  ctx.arc(cx,cy,core+8,0,Math.PI*2);
  ctx.strokeStyle='rgba(136,232,255,.18)';
  ctx.lineWidth=1;
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(cx,cy,core-14,0,Math.PI*2);
  ctx.strokeStyle='rgba(136,232,255,.1)';
  ctx.stroke();
}

function clearCanvas(canvas){
  const viewport=canvasViewport(canvas,220);
  if(!viewport) return;
  viewport.ctx.clearRect(0,0,viewport.w,viewport.h);
}

function last7DayKeys(){
  const out=[]; const d=new Date(); d.setHours(0,0,0,0);
  for(let i=6;i>=0;i--){ const n=new Date(d); n.setDate(d.getDate()-i); out.push(dateKey(n)); }
  return out;
}

function dailyNetConta(dayKey){
  return (st.tx||[])
    .filter(t=>t.account==='conta'&&dateKey(t.at)===dayKey)
    .reduce((sum,t)=>{
      if(t.type==='set') return sum+((Number(t.value)||0)-(Number(t.prev)||0));
      return sum+(t.type==='in'?(Number(t.value)||0):-(Number(t.value)||0));
    },0);
}

function dailyCardSpend(dayKey){
  return getAllCreditCards().reduce((total, c) => {
    return total + ((c && c.tx) || [])
      .filter(t=>t.type==='expense'&&dateKey(t.at)===dayKey)
      .reduce((sum,t)=>sum+(Number(t.value)||0),0);
  }, 0);
}

function pruneDailyStats(maxDays){
  const cutoff=lastDaysStart(maxDays);
  const keep={};
  Object.entries(st.dailyStats||{}).forEach(([k,v])=>{ if(parse(k)>=cutoff) keep[k]=v; });
  st.dailyStats=keep;
}

// Funções de rotina/hábitos
function toggleHabit(habitId){
  const h=st.habits.find(x=>x.id===habitId); if(!h) return;
  h.done=!h.done; st.xp=Math.max(0,st.xp+(h.done?XP_H:-XP_H));
  if(h.done){
    h.lastDoneAt=new Date().toISOString();
    h.skillTag=detectSkill(h.name)||'';
    adjustSkillXp(h.skillTag,25);
    pushRoutineLog('done',h);
    haptic('success');
    showToast('✓ Hábito cumprido! +'+XP_H+' XP','ok');
    const allDone=st.habits.length>0 && st.habits.every(x=>x.done);
    if(allDone){
      triggerConfetti();
      showToast('🎉 Parabéns! 100% da rotina diária concluída!','ok');
    }
  } else {
    adjustSkillXp(h.skillTag||detectSkill(h.name),-25);
    h.skillTag='';
    pushRoutineLog('undo',h);
    haptic('light');
  }
  save(true); renderHabits(); refreshGame();
}

function renderHabits(){
  const emptyHtml='<p class="empty" style="padding:12px;">Nenhum hábito ainda. Adicione o primeiro para começar hoje!</p>';
  if(!st.habits.length){
    if(el.hList) el.hList.innerHTML=emptyHtml;
    if(el.homeHabitList) el.homeHabitList.innerHTML='<p class="empty" style="padding:14px;">Nenhuma missão ativa para hoje. Clique em "+ Novo Hábito" para começar!</p>';
    renderFocusHabitOptions(); renderFocusSession(); renderRoutineTimeline(); return;
  }
  if(el.hList){
    el.hList.innerHTML=st.habits.map(h=>`
      <article class="habit ${h.done?'done':''}" data-id="${h.id}">
        <div class="r1">
          <input data-f="name" type="text" value="${esc(h.name)}" placeholder="Nome do hábito" />
          <button class="ck ${h.done?'done':''}" type="button" data-act="toggle">${h.done?'✓':'○'}</button>
        </div>
        <div class="two">
          <input data-f="goal" type="text" value="${esc(h.goal||'')}" placeholder="Meta (min, quantidade...)" />
          <input data-f="date" type="date" value="${h.date||today()}" />
        </div>
        <div class="line">
          <span class="mut">${h.done?'Concluído':'Pendente'}${h.lastDoneAt?` · Última: ${shortDate(h.lastDoneAt)}`:''}${h.date?` · Data: ${dateBr(h.date)}`:''}</span>
          <button class="danger" type="button" data-act="del">Remover</button>
        </div>
      </article>`).join('');
  }
  if(el.homeHabitList){
    el.homeHabitList.innerHTML=st.habits.map(h=>`
      <div class="habit ${h.done?'done':''}" data-id="${h.id}" style="display:flex;justify-content:space-between;align-items:center;padding:10px 12px;border-radius:12px;background:rgba(255,255,255,.02);border:1px solid var(--ln);">
        <div style="display:grid;gap:2px;min-width:0;">
          <strong style="font-size:.9rem;${h.done?'text-decoration:line-through;color:var(--mut);':''}">${safe(h.name)}</strong>
          <span class="mut" style="font-size:.73rem;">${h.goal?safe(h.goal):'Sem meta definida'}${h.done?' · ✓ Cumprido':' · Pendente'}</span>
        </div>
        <button class="ck ${h.done?'done':''}" type="button" data-act="toggle" style="width:36px;height:36px;border-radius:10px;font-size:1.1rem;flex-shrink:0;">${h.done?'✓':'○'}</button>
      </div>
    `).join('');
  }
  renderFocusHabitOptions();
  renderFocusSession();
  renderRoutineTimeline();
}

function renderRoutineTimeline(){
  if(!el.routineLog) return;
  el.routineDateInfo.textContent=`Hoje: ${fullDate(new Date())} · cada hábito pode ser registrado com a própria data.`;
  const start=lastDaysStart(5);
  const logs=(st.routineLog||[]).filter(r=>new Date(r.at)>=start).sort((a,b)=>new Date(b.at)-new Date(a.at)).slice(0,16);
  if(!logs.length){el.routineLog.innerHTML='<p class="empty">Sem eventos de rotina nos últimos 5 dias.</p>';return;}
  el.routineLog.innerHTML=logs.map(r=>{
    const action=r.action==='done'?'Concluiu':r.action==='undo'?'Desmarcou':r.action==='add'?'Criou':'Removeu';
    return `<p class="h"><span>${action}: ${safe(r.habit||'Hábito')}</span><span>${shortDate(r.at)}</span></p>`;
  }).join('');
}

function pushRoutineLog(action,habit){
  st.routineLog=Array.isArray(st.routineLog)?st.routineLog:[];
  st.routineLog.unshift({id:id(),action,habit:txt(habit && habit.name ? habit.name : 'Hábito',60),at:new Date().toISOString()});
  st.routineLog=st.routineLog.slice(0,240);
}

function refreshGame(){
  const total=st.habits.length, done=st.habits.filter(h=>h.done).length, p=total?Math.round(done/total*100):0;
  st.dailyStats=st.dailyStats||{};
  st.dailyStats[today()]={done,total,percent:p};
  pruneDailyStats(90);
  streakByDay(total,done); motivation(p,done,total); renderSummary(); renderAchievements();
}

// Funções de atualização de XP, nível e streak
function streakByDay(total,done){
  if(total>0&&done===total&&!st.routineDone){st.routineDone=true;st.streak+=1;}
  if(done<total&&st.routineDone){st.routineDone=false;st.streak=Math.max(0,st.streak-1);}
  save();
}
function motivation(p,done,total){
  const msg=total===0?'Seu sistema começa com o primeiro hábito. Crie sua base.':p===100?'Você cumpriu tudo. Isso é disciplina weedverso.':p>=75?'Falta pouco. Termine forte e mantenha o streak.':p>=45?'Bom ritmo. A consistência está aparecendo.':done>0?'Você já iniciou. Continue e acelere sua evolução.':'Você está construindo sua melhor versão.';
  el.mot.textContent=msg;
}
// Funções de finanças/saldos
function renderFinance(){
  const entries = Object.entries(st.balances).filter(([k, a]) => {
    // Para o usuário João (IS_DEFAULT_USER), remove o box de saldo reserva na tela inicial
    if (IS_DEFAULT_USER && (k === 'reserva' || (a && a.label && a.label.toLowerCase().trim() === 'reserva'))) {
      return false;
    }
    return true;
  });
  el.fGrid.innerHTML=entries.map(([k,a])=>{
    const editing=Boolean(ui.balances[k]);
    return `<article class="fcard" data-acc="${k}">
      <div class="line">
        <div>
          <span class="mini">${k==='conta'?'Conta principal':'Saldo disponível'}</span>
          <strong>${safe(a.label)}</strong>
        </div>
        <button type="button" class="iconBtn ${editing?'active':''}" data-act="edit-meta" title="Editar ${esc(a.label)}">✎</button>
      </div>
      ${editing?`<input data-f="label" type="text" maxlength="26" value="${esc(a.label)}" placeholder="Nome da carteira" />`:''}
      <div data-bal class="bal">${money(a.amount)}</div>
      <div class="actionLayout">
        <div class="actionFields">
          <div class="two">
            <input data-v type="number" step="0.01" inputmode="decimal" placeholder="Valor" />
            <input data-note type="text" maxlength="42" placeholder="Categoria ou descrição" />
          </div>
        </div>
        <div class="actionStack">
          <button type="button" class="btn" data-act="in">+ Entrada</button>
          <button type="button" class="danger" data-act="out">- Saída</button>
          ${editing?`<button type="button" class="ghost" data-act="set">Definir saldo</button>`:''}
        </div>
      </div>
    </article>`;
  }).join('');
  renderHistory();
  renderFoodStatement();
  renderAccountFlowChart();
}

function move(acc,type,value,note){
  if(!st.balances[acc]) return;
  const delta = type==='in'?Number(value):-Number(value);
  st.balances[acc].amount = roundMoneyValue((Number(st.balances[acc].amount)||0) + delta);
  const meta=categoryMeta(note,'Sem categoria');
  st.tx.unshift({id:id(),account:acc,type,value,note:txt(note,42),category:meta.label,categoryKey:meta.key,at:new Date().toISOString()});
  haptic('medium');
  save(true); renderFinance(); renderSummary(); flash(document.querySelector(`[data-acc="${acc}"] [data-bal]`),type);
}

function renderHistory(){
  if(!el.hist) return;
  const editing=Boolean(ui.statement.wallet);
  const banner=editing?renderStatementModeBanner('Modo edição ativo na conta principal. Use o lápis para alterar a transação e o X para remover.'):'';
  const items=sortTransactionsDesc((st.tx||[]).filter(t=>t.account==='conta')).slice(0,12);
  if(!items.length){el.hist.innerHTML=`${banner}<p class="empty">Sem movimentações na conta principal ainda.</p>`;return;}
  el.hist.innerHTML=banner+items.map(t=>{
    const name=(st.balances[t.account] && st.balances[t.account].label) ? st.balances[t.account].label : defLabel(t.account), d=shortDate(t.at);
    const isEditing=isStatementEditorActive('wallet','wallet',t.id,'');
    if(t.type==='set'){
      const note=t.note?` · ${safe(t.note)}`:'';
      return renderStatementRow({
        section:'wallet',
        primaryHtml:`Ajuste em ${safe(name)}`,
        secondaryHtml:`${money(t.prev)} → ${money(t.value)}${note}`,
        meta:d,
        editable:editing,
        isEditing:isEditing,
        editorHtml:isEditing?renderStatementEditor({section:'wallet',source:'wallet',txId:t.id,goalId:''}):'',
        txId:t.id,
        source:'wallet'
      });
    }
    const s=t.type==='in'?'+':'-',c=t.type==='in'?'pos':'neg';
    const note=t.note?` · ${safe(t.note)}`:'';
    return renderStatementRow({
      section:'wallet',
      primaryHtml:`<span class="${c}">${s} ${money(t.value)}</span> em ${safe(name)}${note}`,
      secondaryHtml:safe(t.category||'Sem categoria'),
      meta:d,
      editable:editing,
      isEditing:isEditing,
      editorHtml:isEditing?renderStatementEditor({section:'wallet',source:'wallet',txId:t.id,goalId:''}):'',
      txId:t.id,
      source:'wallet'
    });
  }).join('');
}

function renderFoodStatement(){
  if(!el.foodStmt) return;
  const editing=Boolean(ui.statement.food);
  const banner=editing?renderStatementModeBanner('Modo edição ativo nos cartões alimentação. Você pode ajustar VA Mercado e VA Refeição por aqui.'):'';
  const items=sortTransactionsDesc((st.tx||[]).filter(t=>t.account==='vale1'||t.account==='vale2')).slice(0,18);
  if(!el.foodStmt) return;
  if(!items.length){el.foodStmt.innerHTML=`${banner}<p class="empty">Sem movimentações nos cartões alimentação ainda.</p>`;return;}
  el.foodStmt.innerHTML=banner+items.map(t=>{
    const name=(st.balances[t.account] && st.balances[t.account].label) ? st.balances[t.account].label : defLabel(t.account), d=shortDate(t.at), monthTag=monthLabel(t.at);
    const isEditing=isStatementEditorActive('food','wallet',t.id,'');
    if(t.type==='set'){
      const note=t.note?` · ${safe(t.note)}`:'';
      return renderStatementRow({
        section:'food',
        primaryHtml:`Ajuste em ${safe(name)}`,
        secondaryHtml:`${money(t.prev)} → ${money(t.value)}${note} · ${safe(monthTag)}`,
        meta:d,
        editable:editing,
        isEditing:isEditing,
        editorHtml:isEditing?renderStatementEditor({section:'food',source:'wallet',txId:t.id,goalId:''}):'',
        txId:t.id,
        source:'wallet'
      });
    }
    const s=t.type==='in'?'+':'-',c=t.type==='in'?'pos':'neg';
    const note=t.note?` · ${safe(t.note)}`:'';
    return renderStatementRow({
      section:'food',
      primaryHtml:`<span class="${c}">${s} ${money(t.value)}</span> em ${safe(name)}${note}`,
      secondaryHtml:`${safe(t.category||'Sem categoria')} · ${safe(monthTag)}`,
      meta:d,
      editable:editing,
      isEditing:isEditing,
      editorHtml:isEditing?renderStatementEditor({section:'food',source:'wallet',txId:t.id,goalId:''}):'',
      txId:t.id,
      source:'wallet'
    });
  }).join('');
}

function shortTime(iso){
  try{
    const d=new Date(iso);
    return isNaN(d)?'':`${String(d.getHours()).padStart(2,'0')}:${String(d.getMinutes()).padStart(2,'0')}`;
  }catch(e){return '';}
}



function copyStatementSummary(){
  const items=allTransactions().slice(0,35);
  if(!items.length){ showToast('Não há movimentações para copiar.','warn'); return; }
  let text=`📊 RESUMO DE MOVIMENTAÇÕES - WEEDVERSO\nGerado em: ${fullDate(new Date())}\n\n`;
  items.forEach(i=>{
    text+=`${i.sign} ${money(i.value)} | ${i.title}${i.note?' ('+i.note+')':''} [${shortDate(i.at)}]\n`;
  });
  if(navigator.clipboard && navigator.clipboard.writeText){
    navigator.clipboard.writeText(text).then(()=>{
      haptic('success');
      showToast('✓ Resumo copiado para a área de transferência!','ok');
    }).catch(()=>{
      showToast('Não foi possível acessar a área de transferência.','error');
    });
  } else {
    showToast('Área de transferência indisponível.','warn');
  }
}

function renderFiveDayStatement(){
  if(!el.last5Stmt) return;
  const editing=Boolean(ui.statement.five);
  const items=last5DaysTransactions();
  const banner=editing?renderStatementModeBanner('Modo edição ativo no consolidado. Você pode ajustar conta principal, cartões alimentação e cartão de crédito.'):'';
  if(!items.length){el.last5Stmt.innerHTML=`${banner}<p class="empty">Sem entradas/saídas da conta principal, alimentação e cartão nos últimos 5 dias.</p>`;return;}
  el.last5Stmt.innerHTML=banner+items.map(i=>{
    const note=i.note?` · ${safe(i.note)}`:'';
    const isEditing=isStatementEditorActive('five',i.source,i.txId,i.goalId||'');
    return renderStatementRow({
      section:'five',
      primaryHtml:`<span class="${i.cls}">${i.sign} ${money(i.value)}</span> ${safe(i.label)}${note}`,
      secondaryHtml:safe(i.category||''),
      meta:shortDate(i.at),
      editable:editing,
      isEditing:isEditing,
      editorHtml:isEditing?renderStatementEditor({section:'five',source:i.source,txId:i.txId,goalId:i.goalId||''}):'',
      txId:i.txId,
      source:i.source,
      goalId:i.goalId
    });
  }).join('');
}

function last5DaysTransactions(){
  const start=lastDaysStart(5);
  const account=(st.tx||[])
    .filter(t=>['conta','vale1','vale2'].includes(t.account)&&new Date(t.at)>=start)
    .map(t=>{
      const labelName=(st.balances[t.account] && st.balances[t.account].label) ? st.balances[t.account].label : defLabel(t.account);
      if(t.type==='set'){
        const diff=(Number(t.value)||0)-(Number(t.prev)||0);
        return {at:t.at,value:Math.abs(diff),sign:diff>=0?'+':'-',cls:diff>=0?'pos':'neg',label:`Ajuste ${labelName}`,note:t.note||'',category:t.category||'Ajuste manual',source:'wallet',txId:t.id};
      }
      const isIn=t.type==='in';
      return {at:t.at,value:Math.abs(Number(t.value)||0),sign:isIn?'+':'-',cls:isIn?'pos':'neg',label:`${isIn?'Entrada':'Saída'} ${labelName}`,note:t.note||'',category:t.category||'Sem categoria',source:'wallet',txId:t.id};
    });

  const card=[];
  getAllCreditCards().forEach((cObj, cIdx) => {
    const cName = (cObj && cObj.name) ? cObj.name : (cIdx === 1 ? 'INFINIT' : 'Cartão');
    const suffix = IS_DEFAULT_USER ? ` (${cName})` : ' cartão crédito';
    ((cObj && cObj.tx) || [])
      .filter(t=>new Date(t.at)>=start)
      .forEach(t=>{
        const isExpense=t.type==='expense';
        const isPayment=t.type==='payment';
        const isReserveIn=t.type==='reserve-in';
        card.push({
          at:t.at,
          value:Math.abs(Number(t.value)||0),
          sign:(isExpense||t.type==='reserve-out')?'-':'+',
          cls:(isExpense||t.type==='reserve-out')?'neg':'pos',
          label:isExpense?`Gasto${suffix}`:(isPayment?`Pagamento${suffix}`:(isReserveIn?`Entrada reserva${suffix}`:`Saída reserva${suffix}`)),
          note:t.desc||'',
          category:t.category||'Sem categoria',
          source:'credit',
          txId:t.id
        });
      });
  });

  return account.concat(card).sort((a,b)=>new Date(b.at)-new Date(a.at)).slice(0,40);
}

function renderCredit(){
  const editing=Boolean(ui.statement.credit);
  const activeCard = getActiveCreditObj();
  const fallbackCardName = (IS_DEFAULT_USER && ui.activeCardSlot === 2) ? 'INFINIT' : 'Cartão weedverso';
  el.ccName.value=activeCard.name||fallbackCardName;
  const used=Math.max(0,Number(activeCard.used)||0), reserved=Math.max(0,Number(activeCard.reserved)||0), uncovered=Math.max(0,used-reserved), pct=used>0?Math.min(100,Math.round((reserved/used)*100)):(reserved>0?100:0);
  el.ccMeta.hidden=!ui.credit;
  setActive(el.ccEditBtn, ui.credit);

  // Exclusividade do usuário João (IS_DEFAULT_USER):
  // Ativa o Dock Anatômico de Dois Cartões, remove ações rápidas e ativa a remodelagem da reserva
  // André e Júlia permanecem 100% inalterados com o layout original
  if(IS_DEFAULT_USER){
    if(!st.credit2 || typeof st.credit2 !== 'object'){
      st.credit2 = { name: 'INFINIT', used: 0, reserved: 0, tx: [] };
    }
    if(el.ccDualCardDock) el.ccDualCardDock.style.display = 'grid';
    const c1Used = Math.max(0, Number(st.credit && st.credit.used) || 0);
    const c1Res = Math.max(0, Number(st.credit && st.credit.reserved) || 0);
    const c1Unc = Math.max(0, c1Used - c1Res);
    const c2Used = Math.max(0, Number(st.credit2 && st.credit2.used) || 0);
    const c2Res = Math.max(0, Number(st.credit2 && st.credit2.reserved) || 0);
    const c2Unc = Math.max(0, c2Used - c2Res);
    const totUsed = c1Used + c2Used;
    const totRes = c1Res + c2Res;
    const totUnc = c1Unc + c2Unc;

    if(el.ccTotalUsedBoth) el.ccTotalUsedBoth.textContent = money(totUsed);
    if(el.ccTotalReservedBoth) el.ccTotalReservedBoth.textContent = money(totRes);
    if(el.ccTotalUncoveredBoth){
      el.ccTotalUncoveredBoth.textContent = money(totUnc);
      el.ccTotalUncoveredBoth.style.color = totUnc > 0 ? '#ffcf5f' : 'var(--p)';
    }

    if(el.ccSlot1Name) el.ccSlot1Name.textContent = (st.credit && st.credit.name) || 'AMEX';
    if(el.ccSlot1Used) el.ccSlot1Used.textContent = money(c1Used);
    if(el.ccSlot1Reserved) el.ccSlot1Reserved.textContent = money(c1Res);
    if(el.ccSlot1Dot) el.ccSlot1Dot.className = 'ccSlotDot ' + (c1Unc > 0 ? 'warn' : 'ok');
    if(el.ccSlot1Btn) el.ccSlot1Btn.classList.toggle('active', ui.activeCardSlot !== 2);

    if(el.ccSlot2Name) el.ccSlot2Name.textContent = (st.credit2 && st.credit2.name) || 'INFINIT';
    if(el.ccSlot2Used) el.ccSlot2Used.textContent = money(c2Used);
    if(el.ccSlot2Reserved) el.ccSlot2Reserved.textContent = money(c2Res);
    if(el.ccSlot2Dot) el.ccSlot2Dot.className = 'ccSlotDot ' + (c2Unc > 0 ? 'warn' : 'ok');
    if(el.ccSlot2Btn) el.ccSlot2Btn.classList.toggle('active', ui.activeCardSlot === 2);

    if(el.virtualCreditCard){
      el.virtualCreditCard.setAttribute('data-card-slot', ui.activeCardSlot === 2 ? '2' : '1');
    }

    if(el.ccQuickActionsSection) el.ccQuickActionsSection.style.display = 'none';
    if(el.ccReserveStandardLayout) el.ccReserveStandardLayout.style.display = 'none';
    if(el.ccReserveDefaultLayout) el.ccReserveDefaultLayout.style.display = 'block';
    if(el.ccDebtsAnatomyBox) el.ccDebtsAnatomyBox.style.display = 'block';
    const resTitle = document.getElementById('ccReserveTitle');
    if(resTitle) resTitle.textContent = `🛡️ Reserva do Cartão (${activeCard.name || fallbackCardName})`;
    if(el.ccReserveCurrentAmount) el.ccReserveCurrentAmount.textContent = money(reserved);
    if(el.ccTransferToContaBtn){
      el.ccTransferToContaBtn.style.opacity = reserved > 0 ? '1' : '0.55';
      el.ccTransferToContaBtn.style.cursor = reserved > 0 ? 'pointer' : 'default';
    }
    renderCreditDebtsCompact();
  } else {
    if(el.ccDualCardDock) el.ccDualCardDock.style.display = 'none';
    if(el.ccDebtsAnatomyBox) el.ccDebtsAnatomyBox.style.display = 'none';
    if(el.virtualCreditCard) el.virtualCreditCard.removeAttribute('data-card-slot');
    if(el.ccQuickActionsSection) el.ccQuickActionsSection.style.display = 'block';
    if(el.ccReserveStandardLayout) el.ccReserveStandardLayout.style.display = 'block';
    if(el.ccReserveDefaultLayout) el.ccReserveDefaultLayout.style.display = 'none';
  }
  if(el.ccMetaSummary) el.ccMetaSummary.textContent=`${activeCard.name||fallbackCardName}`;
  if(el.ccMetaHint) el.ccMetaHint.textContent=ui.credit?'Edição do cartão ativa.':creditReserveStatus(used,reserved);
  if(el.ccUsed){
    el.ccUsed.textContent=money(used);
    el.ccUsed.style.color=used>reserved&&used>0?'#ffcf5f':'#ffffff';
  }
  if(el.ccUncovered) el.ccUncovered.textContent=money(uncovered);
  if(el.ccReserved) el.ccReserved.textContent=money(reserved);
  if(el.ccUncovered) el.ccUncovered.style.color=uncovered>0?'#ffcf5f':'var(--p)';
  if(el.ccBar) el.ccBar.style.width=`${pct}%`;

  // Atualiza dados no Cartão Virtual
  if(el.ccCardUsed && el.ccCardUsed !== el.ccUsed) el.ccCardUsed.textContent=money(used);
  if(el.ccCardReserved && el.ccCardReserved !== el.ccReserved) el.ccCardReserved.textContent=money(reserved);
  if(el.ccCardName) el.ccCardName.textContent=activeCard.name||(IS_DEFAULT_USER && ui.activeCardSlot === 2 ? 'INFINIT' : 'weedverso Black');
  if(el.ccCardCoverageStatus){
    if(used>0 && uncovered<=0){
      el.ccCardCoverageStatus.className='virtualCardStatus ok';
      el.ccCardCoverageStatus.textContent='🛡️ 100% Coberta';
    } else if(uncovered>0){
      el.ccCardCoverageStatus.className='virtualCardStatus warn';
      el.ccCardCoverageStatus.textContent=`⚠️ Falta ${money(uncovered)}`;
    } else {
      el.ccCardCoverageStatus.className='virtualCardStatus ok';
      el.ccCardCoverageStatus.textContent='✓ Zerado';
    }
  }

  renderCreditDescChart();
  if(!el.ccHistory) return;

  const banner=editing?renderStatementModeBanner('Modo edição ativo no cartão. Ajuste o lançamento com o lápis ou remova com o X.'):'';
  const items=sortTransactionsDesc(activeCard.tx).slice(0,8);
  if(!items.length){el.ccHistory.innerHTML=`${banner}<p class="empty">Sem lançamentos neste cartão.</p>`;return;}
  el.ccHistory.innerHTML=banner+items.map(t=>{
    const map={
      expense:{sign:'-',cls:'neg',kind:'Gasto'},
      payment:{sign:'+',cls:'pos',kind:'Pagamento'},
      'reserve-in':{sign:'+',cls:'pos',kind:'Reserva cartão'},
      'reserve-out':{sign:'-',cls:'neg',kind:'Saída da reserva'}
    };
    const isEditing=isStatementEditorActive('credit','credit',t.id,'');
    const kindData=map[t.type]||map.payment, desc=t.desc?` · ${safe(t.desc)}`:'', monthTag=monthLabel(t.at);
    return renderStatementRow({
      section:'credit',
      primaryHtml:`<span class="${kindData.cls}">${kindData.sign} ${money(t.value)}</span> ${kindData.kind}${desc}`,
      secondaryHtml:`${safe(t.category||'Sem categoria')} · ${safe(monthTag)}`,
      meta:shortDate(t.at),
      editable:editing,
      isEditing:isEditing,
      editorHtml:isEditing?renderStatementEditor({section:'credit',source:'credit',txId:t.id,goalId:''}):'',
      txId:t.id,
      source:'credit'
    });
  }).join('');
}

function creditMove(type){
  const raw=parseFloat((el.ccValue.value||'').replace(',','.')), v=Number.isFinite(raw)?Math.abs(raw):0;
  const desc=txt(el.ccDesc.value,42);
  if(v<=0) return;
  const activeCard = getActiveCreditObj();
  if(type==='expense') activeCard.used = (Number(activeCard.used)||0) + v;
  else activeCard.used=Math.max(0,(Number(activeCard.used)||0)-v);
  const meta=categoryMeta(desc,type==='expense'?'Sem categoria':'Pagamento cartao');
  activeCard.tx = activeCard.tx || [];
  activeCard.tx.unshift({id:id(),type,value:v,desc,category:meta.label,categoryKey:meta.key,at:new Date().toISOString()});
  haptic('medium');
  save(true); renderCredit(); renderSummary();
  el.ccValue.value=''; el.ccDesc.value='';
  showToast(type==='expense'?'✓ Gasto no cartão salvo!':'✓ Pagamento de fatura salvo!','ok');
}

function creditReserveMove(type, inputEl){
  const targetInput = inputEl || (IS_DEFAULT_USER && el.ccDefaultReserveValue ? el.ccDefaultReserveValue : el.ccReserveValue);
  const raw=parseFloat(((targetInput && targetInput.value)||'').replace(',','.')), v=Number.isFinite(raw)?Math.abs(raw):0;
  if(v<=0) return;
  const activeCard = getActiveCreditObj();
  activeCard.reserved=Math.max(0,(Number(activeCard.reserved)||0)+(type==='in'?v:-v));
  const meta=categoryMeta('Reserva cartao','Reserva cartao');
  activeCard.tx = activeCard.tx || [];
  activeCard.tx.unshift({id:id(),type:type==='in'?'reserve-in':'reserve-out',value:v,desc:'Reserva cartão',category:meta.label,categoryKey:meta.key,at:new Date().toISOString()});
  haptic('medium');
  save(true); renderCredit(); renderSummary();
  if(targetInput) targetInput.value='';
  if(el.ccReserveValue) el.ccReserveValue.value='';
  if(el.ccDefaultReserveValue) el.ccDefaultReserveValue.value='';
  showToast(type==='in'?'✓ Reserva adicionada!':'✓ Retirada da reserva efetuada!','ok');
}

function creditReserveStatus(used,reserved){
  if(used<=0&&reserved<=0) return 'Sem fatura e sem saldo reservado no momento.';
  if(used<=0&&reserved>0) return `Reserva pronta: ${money(reserved)} disponível para a próxima fatura.`;
  const uncovered=Math.max(0,used-reserved);
  const coverage=Math.min(100,Math.round((reserved/used)*100));
  return uncovered>0?`Reserva cobre ${coverage}% da fatura. Faltam ${money(uncovered)}.`:`Reserva cobre 100% da fatura atual.`;
}

function renderCreditDebtsCompact(){
  if(!IS_DEFAULT_USER || !el.ccDebtsAnatomyBox || !el.ccDebtsCompactList) return;
  const openMyDebts = (st.myDebts || []).filter(d => !d.paid);
  const openDebtors = (st.debtors || []).filter(d => !d.paid);

  const myDebtsTotal = roundMoneyValue(openMyDebts.reduce((s, d) => s + debtRemainingAmount(d), 0));
  const debtorsTotal = roundMoneyValue(openDebtors.reduce((s, d) => s + debtorRemainingAmount(d), 0));

  if(el.ccDebtsMyBadge) el.ccDebtsMyBadge.textContent = money(myDebtsTotal);
  if(el.ccDebtsDebtorsBadge) el.ccDebtsDebtorsBadge.textContent = money(debtorsTotal);

  const activeTab = ui.ccDebtsTab === 'debtors' ? 'debtors' : 'myDebts';
  if(el.ccDebtsTabMy) el.ccDebtsTabMy.classList.toggle('active', activeTab === 'myDebts');
  if(el.ccDebtsTabDebtors) el.ccDebtsTabDebtors.classList.toggle('active', activeTab === 'debtors');
  if(el.ccDebtsQuickAddBtn){
    el.ccDebtsQuickAddBtn.textContent = activeTab === 'debtors' ? '+ Cobrar' : '+ Dívida';
  }
  if(el.ccDebtsMiniSummary){
    if(activeTab === 'myDebts'){
      const monthlySum = roundMoneyValue(openMyDebts.reduce((s, d) => s + debtInstallmentValue(d), 0));
      el.ccDebtsMiniSummary.textContent = openMyDebts.length
        ? `${openMyDebts.length} em aberto · parcelas do mês: ${money(monthlySum)}`
        : 'Nenhuma parcela/dívida pendente';
    } else {
      el.ccDebtsMiniSummary.textContent = openDebtors.length
        ? `${openDebtors.length} cobrança(s) ativa(s) para receber`
        : 'Ninguém te devendo no momento';
    }
  }

  const maxVisible = ui.ccDebtsExpanded ? 50 : 3;

  if(activeTab === 'myDebts'){
    // Ordena priorizando dívidas de cartão ('card') e mais urgentes
    const sorted = openMyDebts.slice().sort((a, b) => {
      const aIsCard = myDebtReasonKey(a) === 'card' ? 0 : 1;
      const bIsCard = myDebtReasonKey(b) === 'card' ? 0 : 1;
      if(aIsCard !== bIsCard) return aIsCard - bIsCard;
      return (a.payDate || '9999-99-99').localeCompare(b.payDate || '9999-99-99');
    });

    if(!sorted.length){
      el.ccDebtsCompactList.innerHTML = `<div class="ccDebtsEmpty">Nenhuma parcela ou dívida pendente. Toque em <strong>+ Dívida</strong> para registrar.</div>`;
      return;
    }

    const visibleItems = sorted.slice(0, maxVisible);
    const hiddenCount = Math.max(0, sorted.length - visibleItems.length);

    const rowsHtml = visibleItems.map(d => {
      const inst = debtInstallments(d);
      const paidInst = debtPaidInstallments(d);
      const instVal = debtInstallmentValue(d);
      const rem = debtRemainingAmount(d);
      const icon = myDebtReasonIcon(d);
      const urg = myDebtUrgencyInfo(d);
      const instBadge = inst > 1 ? `<span class="ccDebtInstPill" data-act="md-change-inst" data-mydeb="${d.id}" title="Alterar parcelas">${paidInst}/${inst}x</span>` : '';
      return `
        <div class="ccDebtCompactRow" data-mydeb="${d.id}">
          <div class="ccDebtRowMain">
            <span class="ccDebtRowIcon">${icon}</span>
            <div class="ccDebtRowInfo">
              <div class="ccDebtRowTitleLine">
                <strong class="ccDebtRowName" data-act="md-timeline" data-creditor="${esc(d.name)}">${safe(d.name)}</strong>
                ${instBadge}
              </div>
              <div class="ccDebtRowMeta">
                ${urg.tagHtml}
                ${inst > 1 ? `<span>· Parc. ${money(instVal)}</span>` : ''}
                ${d.note ? `<span>· ${safe(d.note)}</span>` : ''}
              </div>
            </div>
          </div>
          <div class="ccDebtRowRight">
            <strong class="ccDebtRowVal">${money(rem)}</strong>
            <div class="ccDebtRowBtns">
              <button type="button" class="ccDebtMiniBtn pay" data-act="md-open-pay" data-mydeb="${d.id}" title="Dar baixa / pagar parcela">✓ Paguei</button>
              <button type="button" class="ccDebtMiniBtn menu" data-act="md-menu" data-mydeb="${d.id}" title="Opções">⋯</button>
            </div>
          </div>
        </div>
      `;
    }).join('');

    const footerHtml = sorted.length > 3 ? `
      <div class="ccDebtsFooter">
        <button type="button" class="ccDebtsExpandBtn" data-act="cc-debts-toggle-expand">
          ${ui.ccDebtsExpanded ? '▲ Recolher lista' : `▼ Ver mais ${hiddenCount} conta(s)`}
        </button>
        <button type="button" class="ccDebtsGotoBtn" data-act="cc-goto-debts">Abrir aba Dívidas →</button>
      </div>
    ` : `
      <div class="ccDebtsFooter" style="justify-content:flex-end;">
        <button type="button" class="ccDebtsGotoBtn" data-act="cc-goto-debts">Gerenciar na aba Dívidas →</button>
      </div>
    `;

    el.ccDebtsCompactList.innerHTML = rowsHtml + footerHtml;
  } else {
    // Aba Quem me Deve (prioriza reason === 'card')
    const sorted = openDebtors.slice().sort((a, b) => {
      const aIsCard = a.reason === 'card' ? 0 : 1;
      const bIsCard = b.reason === 'card' ? 0 : 1;
      if(aIsCard !== bIsCard) return aIsCard - bIsCard;
      return (a.payDate || '9999-99-99').localeCompare(b.payDate || '9999-99-99');
    });

    if(!sorted.length){
      el.ccDebtsCompactList.innerHTML = `<div class="ccDebtsEmpty">Nenhuma cobrança em aberto. Toque em <strong>+ Cobrar</strong> para registrar quem passou no seu cartão.</div>`;
      return;
    }

    const visibleItems = sorted.slice(0, maxVisible);
    const hiddenCount = Math.max(0, sorted.length - visibleItems.length);

    const rowsHtml = visibleItems.map(d => {
      const inst = debtorInstallments(d);
      const paidInst = debtorPaidInstallments(d);
      const instVal = debtorInstallmentValue(d);
      const rem = debtorRemainingAmount(d);
      const icon = debtorReasonIcon(d.reason || 'card');
      const urg = debtorUrgencyInfo(d);
      const instBadge = inst > 1 ? `<span class="ccDebtInstPill">${paidInst}/${inst}x</span>` : '';
      return `
        <div class="ccDebtCompactRow" data-deb="${d.id}">
          <div class="ccDebtRowMain">
            <span class="ccDebtRowIcon">${icon}</span>
            <div class="ccDebtRowInfo">
              <div class="ccDebtRowTitleLine">
                <strong class="ccDebtRowName" data-act="dv-person-history" data-person="${esc(d.name)}">${safe(d.name)}</strong>
                ${instBadge}
              </div>
              <div class="ccDebtRowMeta">
                ${urg.tagHtml}
                ${inst > 1 ? `<span>· Parc. ${money(instVal)}</span>` : ''}
                ${d.note ? `<span>· ${safe(d.note)}</span>` : ''}
              </div>
            </div>
          </div>
          <div class="ccDebtRowRight">
            <strong class="ccDebtRowVal">${money(rem)}</strong>
            <div class="ccDebtRowBtns">
              <button type="button" class="ccDebtMiniBtn wa" data-act="dv-charge-wa" data-deb="${d.id}" title="Cobrar no WhatsApp">💬</button>
              <button type="button" class="ccDebtMiniBtn pay" data-act="dv-open-receive" data-deb="${d.id}" title="Registrar recebimento">✓ Recebi</button>
              <button type="button" class="ccDebtMiniBtn menu" data-act="dv-open-menu" data-deb="${d.id}" title="Opções">⋯</button>
            </div>
          </div>
        </div>
      `;
    }).join('');

    const footerHtml = sorted.length > 3 ? `
      <div class="ccDebtsFooter">
        <button type="button" class="ccDebtsExpandBtn" data-act="cc-debts-toggle-expand">
          ${ui.ccDebtsExpanded ? '▲ Recolher lista' : `▼ Ver mais ${hiddenCount} cobrança(s)`}
        </button>
        <button type="button" class="ccDebtsGotoBtn" data-act="cc-goto-debts">Abrir aba Dívidas →</button>
      </div>
    ` : `
      <div class="ccDebtsFooter" style="justify-content:flex-end;">
        <button type="button" class="ccDebtsGotoBtn" data-act="cc-goto-debts">Gerenciar na aba Dívidas →</button>
      </div>
    `;

    el.ccDebtsCompactList.innerHTML = rowsHtml + footerHtml;
  }
}

function debtInstallments(item){
  return Math.min(999,Math.max(1,parseInt((item&&item.installments)||1,10)||1));
}
function debtPaidInstallments(item){
  return Math.min(debtInstallments(item),Math.max(0,parseInt((item&&item.installmentsPaid)||0,10)||0));
}
function debtInstallmentValue(item){
  return Math.max(0,Number(item&&((item.installmentValue!=null)?item.installmentValue:item.amount))||0);
}
function roundMoneyValue(value){
  return Math.round((Number(value)||0)*100)/100;
}
function debtRemainingAmount(item){
  if(!item || item.paid) return 0;
  const inst = debtInstallments(item);
  const instVal = debtInstallmentValue(item);
  const totalDebt = roundMoneyValue(inst * instVal);
  if(Array.isArray(item.payments) && item.payments.length > 0){
    const paidSoFar = item.payments.reduce((s,p) => s + Number(p.value||0), 0);
    return roundMoneyValue(Math.max(0, totalDebt - paidSoFar));
  }
  const remaining = Math.max(0, inst - debtPaidInstallments(item));
  return roundMoneyValue(instVal * remaining);
}
function debtPaidAmount(item){
  if(!item) return 0;
  if(Array.isArray(item.payments) && item.payments.length > 0){
    return roundMoneyValue(item.payments.reduce((s,p) => s + Number(p.value||0), 0));
  }
  return roundMoneyValue(debtInstallmentValue(item)*debtPaidInstallments(item));
}
function debtCompletionPct(item){
  const installments=debtInstallments(item);
  return Math.min(100,Math.round((debtPaidInstallments(item)/installments)*100));
}
function myDebtPortfolioTotal(){
  return (st.myDebts||[]).reduce((sum,item)=>sum+debtRemainingAmount(item),0);
}
function myDebtMonthlyTotal(){
  return (st.myDebts||[]).reduce((sum,item)=>{
    if(item && !item.paid){
      return sum + debtInstallmentValue(item);
    }
    return sum;
  },0);
}
function myDebtPaidTotal(){
  return (st.myDebts||[]).reduce((sum,item)=>sum+debtPaidAmount(item),0);
}

function sortDebtEntries(items){
  return (items||[]).slice().sort((a,b)=>{
    if(shouldShowDebtorNow(a)!==shouldShowDebtorNow(b)) return shouldShowDebtorNow(a)?-1:1;
    const monthDiff=compareDebtorMonth(a,b);
    if(monthDiff!==0) return monthDiff;
    if(Number(a.paid)!==Number(b.paid)) return Number(a.paid)-Number(b.paid);
    return new Date(b.at||0)-new Date(a.at||0);
  });
}
function sortMyDebtEntries(items){
  return (items||[]).slice().sort((a,b)=>{
    const dateA=String(a.payDate||'9999-12-31');
    const dateB=String(b.payDate||'9999-12-31');
    if(dateA!==dateB) return dateA<dateB?-1:1;
    return new Date(b.at||0)-new Date(a.at||0);
  });
}
function compareMonthGroupKeys(a,b,desc){
  if(a===b) return 0;
  if(a==='sem-mes') return 1;
  if(b==='sem-mes') return -1;
  return desc?(a<b?1:-1):(a>b?1:-1);
}
function groupMyDebtEntries(items,desc){
  const grouped={};
  sortMyDebtEntries(items).forEach(item=>{
    const key=monthKeyFromValue(item.payDate)||'sem-mes';
    if(!grouped[key]){
      grouped[key]={
        key,
        label:key==='sem-mes'?'Sem mês definido':monthLabelFromKey(key),
        items:[],
        remaining:0,
        paid:0
      };
    }
    grouped[key].items.push(item);
    grouped[key].remaining=roundMoneyValue(grouped[key].remaining+debtRemainingAmount(item));
    grouped[key].paid=roundMoneyValue(grouped[key].paid+debtPaidAmount(item));
  });
  return Object.values(grouped).sort((a,b)=>compareMonthGroupKeys(a.key,b.key,desc));
}
const MD_REASONS = {
  house: { label: 'Contas da Casa', icon: '🏠' },
  loan: { label: 'Empréstimo', icon: '🏦' },
  card: { label: 'Fatura / Cartão', icon: '💳' },
  service: { label: 'Serviços', icon: '📱' },
  other: { label: 'Outro', icon: '📦' }
};

function inferMyDebtReason(name){
  const n = foldText(name||'');
  if(/aluguel|luz|agua|água|energia|internet|condominio|condomínio|gas|gás|enel|sabesp|cpfl|claro|vivo|oi/.test(n)) return 'house';
  if(/emprestimo|empréstimo|banco|financiamento|consignado|parcela carro|carro|moto|veiculo|veículo|caixa/.test(n)) return 'loan';
  if(/cartao|cartão|fatura|nubank|inter|itau|itaú|bradesco|santander|amex|c6|picpay/.test(n)) return 'card';
  if(/spotify|netflix|academia|plano|celular|assinatura|curso|faculdade|escola|youtube/.test(n)) return 'service';
  return 'other';
}

function myDebtReasonKey(d){
  return (d && d.reason && MD_REASONS[d.reason]) ? d.reason : inferMyDebtReason(d && d.name);
}

function myDebtReasonIcon(d){
  const k = myDebtReasonKey(d);
  return (MD_REASONS[k] && MD_REASONS[k].icon) || '🏠';
}

function myDebtUrgencyInfo(d){
  if(d.paid) return { level: 4, tagHtml: '<span class="tag ok">✓ Quitada</span>', statusText: 'Quitada', delayDays: 0 };
  if(!d.payDate){
    return { level: 3, tagHtml: '<span class="tag" style="opacity:.7">Sem pressa</span>', statusText: 'Sem pressa', delayDays: 0 };
  }
  const todayStr = today();
  const diff = days(todayStr, d.payDate); // negative if overdue
  if(diff < 0){
    const delay = Math.abs(diff);
    let tagCls = 'dvTagDelayYellow';
    let label = `venceu há ${delay}d`;
    if(delay > 30){
      tagCls = 'dvTagDelayRed';
      label = `🔥 venceu há ${delay}d`;
    } else if(delay > 7){
      tagCls = 'dvTagDelayOrange';
      label = `venceu há ${delay}d`;
    }
    return {
      level: 1, // 🔴 Vencidas
      tagHtml: `<span class="${tagCls}">${label}</span>`,
      statusText: label,
      delayDays: delay,
      isOverdue: true
    };
  }
  if(diff <= 7){
    const label = diff === 0 ? 'vence hoje' : (diff === 1 ? 'vence amanhã' : `vence em ${diff}d`);
    return {
      level: 2, // 🟡 Esta semana
      tagHtml: `<span class="tag warn" style="background:rgba(255,207,95,.15);color:#ffd056;border-color:rgba(255,207,95,.4)">${label}</span>`,
      statusText: label,
      delayDays: 0,
      isWeek: true
    };
  }
  return {
    level: 3, // ⚪ Sem pressa
    tagHtml: `<span class="tag month" style="color:#9fb3a8">vence em ${dateBr(d.payDate)}</span>`,
    statusText: `vence em ${dateBr(d.payDate)}`,
    delayDays: 0
  };
}

function renderMyDebtSingleCard(d, isNested=false){
  const inst = debtInstallments(d);
  const paidInst = debtPaidInstallments(d);
  const instVal = debtInstallmentValue(d);
  const remaining = debtRemainingAmount(d);
  const reasonKey = myDebtReasonKey(d);
  const reasonIcon = (MD_REASONS[reasonKey] && MD_REASONS[reasonKey].icon) || '🏠';
  const urgency = myDebtUrgencyInfo(d);

  let dotsHtml = '';
  if(inst > 1){
    const maxDots = Math.min(6, inst);
    const dots = Array.from({length: maxDots}, (_, i) => {
      const isDone = i < paidInst;
      return `<span style="color:${isDone ? '#ff2a55' : 'rgba(255,255,255,.2)'}">${isDone ? '●' : '○'}</span>`;
    }).join('');
    const extraLabel = inst > 6 ? `<span style="font-size:.65rem;opacity:.55;margin-left:1px">+${inst-6}</span>` : '';
    dotsHtml = `<span class="dvDots" data-act="md-change-inst" data-mydeb="${d.id}" title="Toque para alterar parcelas (${paidInst}/${inst})" style="cursor:pointer">${dots}${extraLabel} <span style="font-size:.68rem;opacity:.8;font-weight:700">${paidInst}/${inst}</span></span>`;
  }

  return `
    <article class="dvCard ${d.paid ? 'paid' : ''}" data-mydeb="${d.id}" ${isNested ? 'style="border-color:rgba(255,42,85,.18);background:rgba(255,255,255,.02);margin-top:2px"' : ''}>
      <div class="dvCardLine1">
        <div class="dvPersonNameWrap">
          <span class="dvReasonIcon" title="${MD_REASONS[reasonKey]?MD_REASONS[reasonKey].label:''}">${reasonIcon}</span>
          <span class="dvPersonName" data-act="md-timeline" data-creditor="${esc(d.name)}" title="Ver histórico">${safe(d.name)}</span>
          ${dotsHtml}
        </div>
        <div class="dvCardAmount">${money(remaining > 0 ? remaining : (d.paid ? debtPaidAmount(d) : instVal))}</div>
      </div>
      <div class="dvCardLine2">
        <div class="dvMetaLeft">
          ${urgency.tagHtml}
          ${inst > 1 ? `<span>· parcela ${money(instVal)}</span>` : ''}
          ${d.note ? `<span>· ${safe(d.note)}</span>` : ''}
        </div>
        <div class="dvMetaRight">
          ${!d.paid ? `<button type="button" class="dvActionBtn receive" data-act="md-open-pay" data-mydeb="${d.id}">✓ Paguei</button>` : ''}
          <button type="button" class="dvActionBtn menu" data-act="md-menu" data-mydeb="${d.id}" title="Mais opções">⋯</button>
        </div>
      </div>
    </article>
  `;
}

function renderMyDebtGroupCard(creditorName, items){
  if(items.length === 1) return renderMyDebtSingleCard(items[0]);
  const totalOpen = roundMoneyValue(items.filter(d=>!d.paid).reduce((s,d)=>s+debtRemainingAmount(d), 0));
  const openCount = items.filter(d=>!d.paid).length;
  const reasonIcon = myDebtReasonIcon(items[0]);

  const anyOverdue = items.some(d=>myDebtUrgencyInfo(d).isOverdue);
  const anyWeek = items.some(d=>myDebtUrgencyInfo(d).isWeek);
  let badgeHtml = '';
  if(anyOverdue) badgeHtml = '<span class="dvTagDelayRed">🔴 Contém vencidas</span>';
  else if(anyWeek) badgeHtml = '<span class="tag warn" style="background:rgba(255,207,95,.15);color:#ffd056;border-color:rgba(255,207,95,.4)">🟡 Vence esta semana</span>';

  return `
    <details class="dvGroupCard" data-group="${esc(creditorName)}">
      <summary class="dvGroupHead">
        <div class="dvCardLine1">
          <div class="dvPersonNameWrap">
            <span class="dvReasonIcon">${reasonIcon}</span>
            <strong style="font-size:.88rem;color:var(--txt)">${safe(creditorName)}</strong>
            <span style="font-size:.7rem;color:var(--mut);background:rgba(255,255,255,.05);padding:2px 6px;border-radius:999px;margin-left:4px">${items.length} contas</span>
          </div>
          <div class="dvCardAmount">${money(totalOpen)}</div>
        </div>
        <div class="dvCardLine2">
          <div class="dvMetaLeft">
            ${badgeHtml}
            <span>${openCount} conta(s) em aberto</span>
          </div>
          <div class="dvMetaRight">
            <span style="font-size:.74rem;color:var(--p)">Ver contas ▾</span>
          </div>
        </div>
      </summary>
      <div class="dvGroupSubItems">
        ${items.map(d=>renderMyDebtSingleCard(d, true)).join('')}
      </div>
    </details>
  `;
}
function debtorInstallments(d){
  return Math.min(999,Math.max(1,parseInt(d&&d.installments||'1',10)||1));
}
function debtorPaidInstallments(d){
  return Math.max(0,parseInt(d&&d.installmentsPaid||'0',10)||0);
}
function debtorInstallmentValue(d){
  if(!d) return 0;
  const inst=debtorInstallments(d);
  const raw=Number(d.installmentValue);
  return Number.isFinite(raw)&&raw>0?raw:roundMoneyValue((Number(d.amount)||0)/inst);
}
function debtorPaidAmount(d){
  if(!d) return 0;
  if(Array.isArray(d.payments)&&d.payments.length){
    return roundMoneyValue(d.payments.reduce((s,p)=>s+Number(p.value||0),0));
  }
  if(d.paid) return roundMoneyValue(Number(d.amount)||0);
  const paid=debtorPaidInstallments(d);
  const val=debtorInstallmentValue(d);
  return roundMoneyValue(paid*val);
}
function debtorRemainingAmount(d){
  if(!d||d.paid) return 0;
  const total=roundMoneyValue(Number(d.amount)||0);
  const paid=debtorPaidAmount(d);
  return roundMoneyValue(Math.max(0,total-paid));
}

function foldText(s){
  return String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim();
}

function debtorReasonIcon(reason){
  switch(reason){
    case 'card': return '💳';
    case 'loan': return '💵';
    case 'split': return '🍕';
    default: return '📦';
  }
}
function debtorReasonLabel(reason){
  switch(reason){
    case 'card': return 'Passei no cartão';
    case 'loan': return 'Emprestei';
    case 'split': return 'Racha';
    default: return 'Outro';
  }
}

function personTrustBadge(personName){
  if(!personName) return { label: 'Novo', cls: 'neutral', icon: '⚪' };
  const target = foldText(personName);
  const items = (st.debtors||[]).filter(d=>foldText(d.name)===target);
  if(!items.length) return { label: 'Novo', cls: 'neutral', icon: '⚪' };

  const todayStr = today();
  let hasSevereOverdue = false;
  let hasPaidHistory = false;

  items.forEach(d=>{
    if(!d.paid && d.payDate){
      const diff = days(todayStr, d.payDate);
      if(diff < -7){
        hasSevereOverdue = true;
      }
    }
    if(d.paid || (Array.isArray(d.payments)&&d.payments.length>0)){
      hasPaidHistory = true;
    }
  });

  if(hasSevereOverdue){
    return { label: 'Costuma atrasar', cls: 'warn', icon: '⚠️' };
  }
  if(hasPaidHistory){
    return { label: 'Paga em dia', cls: 'ok', icon: '⭐' };
  }
  return { label: 'Novo', cls: 'neutral', icon: '⚪' };
}

function debtorUrgencyInfo(d){
  if(d.paid) return { level: 4, tagHtml: '<span class="tag ok">✓ Quitado</span>', statusText: 'Quitado', delayDays: 0 };
  if(!d.payDate){
    return { level: 3, tagHtml: '<span class="tag" style="opacity:.7">Sem pressa</span>', statusText: 'Sem pressa', delayDays: 0 };
  }
  const todayStr = today();
  const diff = days(todayStr, d.payDate); // negative if overdue
  if(diff < 0){
    const delay = Math.abs(diff);
    let tagCls = 'dvTagDelayYellow';
    let label = `venceu há ${delay}d`;
    if(delay > 30){
      tagCls = 'dvTagDelayRed';
      label = `🔥 venceu há ${delay}d`;
    } else if(delay > 7){
      tagCls = 'dvTagDelayOrange';
      label = `venceu há ${delay}d`;
    }
    return {
      level: 1, // 🔴 Vencidas
      tagHtml: `<span class="${tagCls}">${label}</span>`,
      statusText: label,
      delayDays: delay,
      isOverdue: true
    };
  }
  if(diff <= 7){
    const label = diff === 0 ? 'vence hoje' : (diff === 1 ? 'vence amanhã' : `vence em ${diff}d`);
    return {
      level: 2, // 🟡 Esta semana
      tagHtml: `<span class="tag warn" style="background:rgba(255,207,95,.15);color:#ffd056;border-color:rgba(255,207,95,.4)">${label}</span>`,
      statusText: label,
      delayDays: 0,
      isWeek: true
    };
  }
  return {
    level: 3, // ⚪ Sem pressa
    tagHtml: `<span class="tag month" style="color:#9fb3a8">vence em ${dateBr(d.payDate)}</span>`,
    statusText: `vence em ${dateBr(d.payDate)}`,
    delayDays: 0
  };
}

function formatChargedTime(iso){
  if(!iso) return '';
  const diffDays = Math.round((Date.now() - new Date(iso).getTime()) / 86400000);
  if(diffDays <= 0) return 'cobrado hoje';
  return `cobrado há ${diffDays}d`;
}

function renderDebtorSingleCard(d, isNested=false){
  const inst = debtorInstallments(d);
  const paidInst = debtorPaidInstallments(d);
  const instVal = debtorInstallmentValue(d);
  const remainingAmount = debtorRemainingAmount(d);
  const isMulti = inst > 1;
  const reason = d.reason || 'other';
  const reasonIcon = debtorReasonIcon(reason);
  const reasonLabel = debtorReasonLabel(reason);
  const urgency = debtorUrgencyInfo(d);
  const trust = personTrustBadge(d.name);

  let dotsHtml = '';
  if(isMulti){
    const maxDots = Math.min(6, inst);
    const dots = Array.from({length: maxDots}, (_, i) => {
      const isDone = i < paidInst;
      return `<span style="color:${isDone ? '#ff2a55' : 'rgba(255,255,255,.2)'}">${isDone ? '●' : '○'}</span>`;
    }).join('');
    const extraLabel = inst > 6 ? `<span style="font-size:.65rem;opacity:.55;margin-left:1px">+${inst-6}</span>` : '';
    dotsHtml = `<span class="dvDots" title="${paidInst}/${inst} parcelas">${dots}${extraLabel} <span style="font-size:.68rem;opacity:.8;font-weight:700">${paidInst}/${inst}</span></span>`;
  }

  const chargedText = d.lastChargedAt ? formatChargedTime(d.lastChargedAt) : '';

  return `
    <article class="dvCard ${d.paid?'paid':''}" data-deb="${d.id}" data-deb-name="${esc(d.name)}">
      <div class="dvCardLine1">
        <div class="dvPersonNameWrap">
          <span class="dvReasonIcon" title="${reasonLabel}">${reasonIcon}</span>
          <span class="dvPersonName" data-act="dv-person-history" data-person="${esc(d.name)}" title="Ver histórico de ${esc(d.name)}">${safe(d.name)}</span>
          ${!isNested ? `<span class="dvTrustBadge ${trust.cls}">${trust.icon} ${trust.label}</span>` : ''}
          ${dotsHtml}
        </div>
        <div class="dvCardAmount">${money(d.paid ? d.amount : remainingAmount)}</div>
      </div>
      <div class="dvCardLine2">
        <div class="dvMetaLeft">
          ${urgency.tagHtml}
          ${isMulti && !d.paid ? `<span>· parcela ${money(instVal)}</span>` : ''}
          ${chargedText ? `<span>· ${chargedText}</span>` : ''}
          ${d.note ? `<span class="mut" title="${esc(d.note)}">· ${safe(d.note)}</span>` : ''}
        </div>
        <div class="dvMetaRight">
          ${!d.paid ? `<button type="button" class="dvActionBtn charge" data-act="dv-charge-wa" data-deb="${d.id}" title="Cobrar no WhatsApp">💬 Cobrar</button>` : ''}
          ${!d.paid ? `<button type="button" class="dvActionBtn receive" data-act="dv-open-receive" data-deb="${d.id}">✓ Recebi</button>` : ''}
          <button type="button" class="dvActionBtn menu" data-act="dv-open-menu" data-deb="${d.id}" title="Opções">⋯</button>
        </div>
      </div>
    </article>
  `;
}

function renderPersonGroupCard(personName, groupItems){
  const total = roundMoneyValue(groupItems.reduce((s,d)=>s+debtorRemainingAmount(d),0));
  const trust = personTrustBadge(personName);
  const isExpanded = Boolean(ui.debtors['grp_'+foldText(personName)]);
  return `
    <article class="dvGroupCard" data-group-person="${esc(personName)}">
      <div class="dvGroupHead" data-act="dv-toggle-group" data-person-key="${esc(foldText(personName))}">
        <div class="dvCardLine1">
          <div class="dvPersonNameWrap">
            <span class="dvReasonIcon">👥</span>
            <span class="dvPersonName" data-act="dv-person-history" data-person="${esc(personName)}">${safe(personName)}</span>
            <span class="dvTrustBadge ${trust.cls}">${trust.icon} ${trust.label}</span>
            <span class="tag" style="font-size:.68rem">${groupItems.length} cobranças</span>
          </div>
          <div class="dvCardAmount">${money(total)}</div>
        </div>
        <div class="dvCardLine2">
          <span class="mut" style="font-size:.72rem">Cobranças agrupadas · toque para ${isExpanded?'recolher ▲':'abrir ▼'}</span>
          <span style="font-size:.74rem;color:var(--p);font-weight:700">${isExpanded?'▲ Fechar':'▼ Ver todas'}</span>
        </div>
      </div>
      <div class="dvGroupSubItems" style="display:${isExpanded?'grid':'none'}">
        ${groupItems.map(d=>renderDebtorSingleCard(d, true)).join('')}
      </div>
    </article>
  `;
}

function renderDebtorItemsWithGrouping(items){
  const byPerson = {};
  items.forEach(d=>{
    const k = foldText(d.name);
    byPerson[k] = byPerson[k] || [];
    byPerson[k].push(d);
  });
  return Object.keys(byPerson).map(k=>{
    const pItems = byPerson[k];
    if(pItems.length === 1){
      return renderDebtorSingleCard(pItems[0]);
    }
    return renderPersonGroupCard(pItems[0].name, pItems);
  }).join('');
}

function renderDebtorBucket(title, badgeClass, items, isQuitadas=false){
  if(!items.length) return '';
  const total = roundMoneyValue(items.reduce((s,d)=>s+(isQuitadas?debtorPaidAmount(d):debtorRemainingAmount(d)), 0));
  const content = isQuitadas
    ? `<div style="display:grid;gap:6px">${items.map(d=>renderDebtorSingleCard(d)).join('')}</div>`
    : renderDebtorItemsWithGrouping(items);

  if(isQuitadas){
    return `
      <details class="dvArchiveDetails" style="margin-top:8px;border:1px solid rgba(255,42,85,.18);border-radius:12px;padding:8px 10px;background:rgba(255,255,255,.015)">
        <summary style="cursor:pointer;display:flex;justify-content:space-between;align-items:center;font-size:.76rem;color:var(--mut);font-weight:700">
          <span>${title} (${items.length})</span>
          <span class="tag ok">${money(total)}</span>
        </summary>
        <div style="margin-top:8px;display:grid;gap:6px">
          ${content}
        </div>
      </details>
    `;
  }

  return `
    <div class="dvSection">
      <div class="dvSectionHead">
        <span>${title} (${items.length})</span>
        <span class="tag ${badgeClass}">${money(total)}</span>
      </div>
      <div class="debtorList">
        ${content}
      </div>
    </div>
  `;
}

function renderDebtors(){
  const all = st.debtors || [];
  const openItems = all.filter(d=>!d.paid);
  const paidItems = all.filter(d=>d.paid);

  // Item 1: Summary Line
  const summaryEl = document.getElementById('dvSummaryLine');
  if(summaryEl){
    const openTotal = roundMoneyValue(openItems.reduce((s,d)=>s+debtorRemainingAmount(d),0));
    const uniqueNames = new Set(openItems.map(d=>foldText(d.name)).filter(Boolean));
    const peopleCount = uniqueNames.size;
    const overdueTotal = roundMoneyValue(openItems.filter(d=>debtorUrgencyInfo(d).isOverdue).reduce((s,d)=>s+debtorRemainingAmount(d),0));

    summaryEl.innerHTML = `
      <span>Me devem <strong>${money(openTotal)}</strong></span>
      <span class="dvSummaryDot">·</span>
      <span><strong>${peopleCount}</strong> ${peopleCount===1?'pessoa':'pessoas'}</span>
      ${overdueTotal > 0 ? `<span class="dvSummaryDot">·</span><span class="dvOverdueBadge">${money(overdueTotal)} vencido</span>` : ''}
    `;
  }

  // Item 2: Progress Bar
  const progressEl = document.getElementById('dvProgress');
  if(progressEl){
    const openTotal = roundMoneyValue(openItems.reduce((s,d)=>s+debtorRemainingAmount(d),0));
    const paidTotal = roundMoneyValue(all.reduce((s,d)=>s+debtorPaidAmount(d),0));
    const totalTracked = roundMoneyValue(openTotal + paidTotal);
    if(totalTracked > 0){
      progressEl.hidden = false;
      const pct = Math.min(100, Math.round((paidTotal / totalTracked) * 100));
      progressEl.innerHTML = `
        <div class="dvProgressTrack">
          <div class="dvProgressFill" style="width:${pct}%"></div>
        </div>
        <div class="dvProgressMeta">
          <span><strong>${pct}% recebido</strong> — ${money(paidTotal)} de ${money(totalTracked)}</span>
        </div>
      `;
    } else {
      progressEl.hidden = true;
    }
  }

  // Item 3: Destaque Esta Semana
  const weekEl = document.getElementById('dvWeek');
  if(weekEl){
    const weekItems = openItems.filter(d=>debtorUrgencyInfo(d).isWeek);
    const weekTotal = roundMoneyValue(weekItems.reduce((s,d)=>{
      const instVal = debtorInstallmentValue(d);
      const rem = debtorRemainingAmount(d);
      return s + (instVal > 0 && instVal < rem ? instVal : rem);
    }, 0));
    if(weekTotal > 0){
      weekEl.hidden = false;
      const names = Array.from(new Set(weekItems.map(d=>d.name).filter(Boolean)));
      weekEl.innerHTML = `<span>📥 Esta semana entram <strong>${money(weekTotal)}</strong> (${names.map(safe).join(', ')})</span>`;
    } else {
      weekEl.hidden = true;
    }
  }

  // Item 8: Ordem por urgência
  const v1 = openItems.filter(d=>debtorUrgencyInfo(d).level === 1); // 🔴 Vencidas
  const v2 = openItems.filter(d=>debtorUrgencyInfo(d).level === 2); // 🟡 Esta semana
  const v3 = openItems.filter(d=>debtorUrgencyInfo(d).level === 3); // ⚪ Sem pressa

  // Sort within buckets by payDate
  const sortFn = (a,b)=>(a.payDate||'9999-99-99').localeCompare(b.payDate||'9999-99-99');
  v1.sort(sortFn);
  v2.sort(sortFn);
  v3.sort(sortFn);
  paidItems.sort((a,b)=>new Date(b.paidAt||b.at||0) - new Date(a.paidAt||a.at||0));

  let html = '';
  if(!openItems.length && !paidItems.length){
    html = '<p class="empty">Nenhuma cobrança registrada ainda. Toque em "+ Cobrar alguém" para começar.</p>';
  } else {
    html = [
      renderDebtorBucket('🔴 Vencidas', 'danger', v1),
      renderDebtorBucket('🟡 Esta semana', 'warn', v2),
      renderDebtorBucket('⚪ Sem pressa', 'month', v3),
      renderDebtorBucket('✅ Quitadas', 'ok', paidItems, true)
    ].filter(Boolean).join('');
  }

  if(el.debList){
    el.debList.className = 'list debtBoard';
    el.debList.innerHTML = html;
  }
  if(el.debtsPageDebList && el.debtsPageDebList !== el.debList){
    el.debtsPageDebList.className = 'list debtBoard';
    el.debtsPageDebList.innerHTML = html;
  }
  const openTotal = roundMoneyValue(openItems.reduce((sum,d)=>sum+debtorRemainingAmount(d),0));
  if(el.debtsPageTotalBox) el.debtsPageTotalBox.textContent = money(openTotal);
  if(el.debtsPageCountBox) el.debtsPageCountBox.textContent = String(openItems.length);
}

function renderMyDebts(){
  if(!Array.isArray(st.myDebts)) st.myDebts = [];
  const all = st.myDebts;
  const openItems = all.filter(d => !d.paid);
  const paidItems = all.filter(d => d.paid);

  const openTotal = roundMoneyValue(openItems.reduce((s,d)=>s+debtRemainingAmount(d), 0));
  const overdueItems = openItems.filter(d => myDebtUrgencyInfo(d).isOverdue);
  const overdueTotal = roundMoneyValue(overdueItems.reduce((s,d)=>s+debtRemainingAmount(d), 0));

  // 1. Resumo em 1 linha (#mdSummaryLine)
  const summaryEl = document.getElementById('mdSummaryLine');
  if(summaryEl){
    let overdueHtml = '';
    if(overdueTotal > 0){
      overdueHtml = `<span class="dvSummaryDot">·</span> <span class="dvOverdueBadge">🔴 ${money(overdueTotal)} vencido</span>`;
    }
    summaryEl.innerHTML = `
      <span>Devo <strong>${money(openTotal)}</strong></span>
      <span class="dvSummaryDot">·</span>
      <span><strong>${openItems.length}</strong> ${openItems.length===1?'conta':'contas'}</span>
      ${overdueHtml}
    `;
  }

  // 2. Barra de quanto já foi pago (#mdProgress)
  const progressEl = document.getElementById('mdProgress');
  if(progressEl){
    const paidTotal = roundMoneyValue(all.reduce((s,d)=>s+debtPaidAmount(d), 0));
    const totalTracked = roundMoneyValue(openTotal + paidTotal);
    if(totalTracked > 0){
      progressEl.hidden = false;
      progressEl.style.display = 'grid';
      const pct = Math.min(100, Math.round((paidTotal / totalTracked) * 100));
      progressEl.innerHTML = `
        <div class="dvProgressTrack">
          <div class="dvProgressFill" style="width:${pct}%"></div>
        </div>
        <div class="dvProgressMeta">
          <span><strong>${pct}% pago</strong> — ${money(paidTotal)} de ${money(totalTracked)}</span>
        </div>
      `;
    } else {
      progressEl.hidden = true;
      progressEl.style.display = 'none';
    }
  }

  // 3. Destaque esta semana (#mdWeek)
  const weekEl = document.getElementById('mdWeek');
  if(weekEl){
    const weekItems = openItems.filter(d => myDebtUrgencyInfo(d).isWeek);
    const weekTotal = roundMoneyValue(weekItems.reduce((s,d)=>{
      const instVal = debtInstallmentValue(d);
      const rem = debtRemainingAmount(d);
      return s + (instVal > 0 && instVal < rem ? instVal : rem);
    }, 0));
    if(weekTotal > 0){
      weekEl.hidden = false;
      weekEl.style.display = 'flex';
      const names = Array.from(new Set(weekItems.map(d=>d.name).filter(Boolean)));
      weekEl.innerHTML = `<span>📤 Esta semana vencem <strong>${money(weekTotal)}</strong> (${names.map(safe).join(', ')})</span>`;
    } else {
      weekEl.hidden = true;
      weekEl.style.display = 'none';
    }
  }

  const listEl = el.myDebtList || document.getElementById('myDebtList');
  if(!listEl) return;

  if(!all.length){
    listEl.className = 'list debtBoard';
    listEl.innerHTML = '<p class="empty" style="text-align:center;padding:24px 12px">Nenhuma dívida a pagar cadastrada.<br>Toque em <strong>+ Adicionar dívida</strong> para registrar suas contas.</p>';
    return;
  }

  // 4. Buckets de urgência
  const v1 = openItems.filter(d => myDebtUrgencyInfo(d).level === 1); // 🔴 Vencidas
  const v2 = openItems.filter(d => myDebtUrgencyInfo(d).level === 2); // 🟡 Esta semana
  const v3 = openItems.filter(d => myDebtUrgencyInfo(d).level === 3); // ⚪ Sem pressa

  const sortFn = (a,b) => (a.payDate || '9999-99-99').localeCompare(b.payDate || '9999-99-99');
  v1.sort(sortFn);
  v2.sort(sortFn);
  v3.sort(sortFn);
  paidItems.sort((a,b) => (b.paidAt || b.at || '').localeCompare(a.paidAt || a.at || ''));

  function groupCreditors(items){
    const map = new Map();
    items.forEach(item => {
      const key = foldText(item.name);
      if(!map.has(key)) map.set(key, { name: item.name, list: [] });
      map.get(key).list.push(item);
    });
    const rendered = [];
    map.forEach(val => {
      rendered.push(renderMyDebtGroupCard(val.name, val.list));
    });
    return rendered.join('');
  }

  let html = '';
  if(v1.length > 0){
    const v1Total = roundMoneyValue(v1.reduce((s,d)=>s+debtRemainingAmount(d), 0));
    html += `
      <section class="dvSection">
        <div class="dvSectionHead" style="color:#ff7d8d">
          <span>🔴 Vencidas (${v1.length})</span>
          <span style="font-family:var(--font-display);font-size:.9rem">${money(v1Total)}</span>
        </div>
        ${groupCreditors(v1)}
      </section>
    `;
  }

  if(v2.length > 0){
    const v2Total = roundMoneyValue(v2.reduce((s,d)=>s+debtRemainingAmount(d), 0));
    html += `
      <section class="dvSection">
        <div class="dvSectionHead" style="color:#ffd056">
          <span>🟡 Vencem esta semana (${v2.length})</span>
          <span style="font-family:var(--font-display);font-size:.9rem">${money(v2Total)}</span>
        </div>
        ${groupCreditors(v2)}
      </section>
    `;
  }

  if(v3.length > 0){
    const v3Total = roundMoneyValue(v3.reduce((s,d)=>s+debtRemainingAmount(d), 0));
    html += `
      <section class="dvSection">
        <div class="dvSectionHead">
          <span>⚪ Próximos vencimentos (${v3.length})</span>
          <span style="font-family:var(--font-display);font-size:.9rem">${money(v3Total)}</span>
        </div>
        ${groupCreditors(v3)}
      </section>
    `;
  }

  if(paidItems.length > 0){
    const paidTotal = roundMoneyValue(paidItems.reduce((s,d)=>s+debtPaidAmount(d), 0));
    html += `
      <details class="archiveMonth" style="margin-top:10px">
        <summary class="archiveSummary">
          <div>
            <strong style="color:#ff597d">✅ Contas Quitadas (${paidItems.length})</strong>
            <span style="font-size:.7rem;color:var(--mut)">Total já pago nestas contas</span>
          </div>
          <span style="font-family:var(--font-display);font-size:.92rem;color:#ff597d">${money(paidTotal)}</span>
        </summary>
        <div class="archiveBody" style="display:grid;gap:6px;padding-top:6px">
          ${paidItems.map(d=>renderMyDebtSingleCard(d)).join('')}
        </div>
      </details>
    `;
  }

  if(!html){
    html = '<p class="empty" style="text-align:center;padding:24px 12px">Todas as suas dívidas cadastradas estão quitadas! 🎉</p>';
  }

  listEl.className = 'list debtBoard';
  listEl.innerHTML = html;
}

function goalThemeIcon(name){
  const s=(name||'').toLowerCase();
  if(/viagem|praia|ferias|voo|passagem/i.test(s)) return '✈️';
  if(/carro|moto|veiculo|ipva|cnh|auto/i.test(s)) return '🚗';
  if(/reserva|emergencia|seguranca|colchao/i.test(s)) return '🛡️';
  if(/casa|ape|apartamento|reforma|aluguel|constru/i.test(s)) return '🏠';
  if(/invest|renda|bolsa|fii|cdi|selic|cripto|btc/i.test(s)) return '📈';
  if(/pc|mac|computador|setup|iphone|ipad|tech/i.test(s)) return '💻';
  return '🎯';
}

function renderGoals(){
  if(!Array.isArray(st.goals)) st.goals=[];
  const weekYield=goalsWeekYield();
  const totalSaved=goalsTotalSaved();
  if(el.goalActiveCount) el.goalActiveCount.textContent=String(st.goals.length);
  if(el.goalWeekYield) el.goalWeekYield.textContent=money(weekYield);
  if(el.goalsTotalSavedBox) el.goalsTotalSavedBox.textContent=money(totalSaved);
  if(!st.goals.length){el.goalList.innerHTML='<p class="empty">Nenhum objetivo ainda. Crie o primeiro para acompanhar seu patrimônio.</p>';return;}

  el.goalList.innerHTML=st.goals.map(g=>{
    const editing=Boolean(ui.goals[g.id]);
    const target=Math.max(0,Number(g.target)||0);
    const saved=Math.max(0,Number(g.saved)||0);
    const left=Math.max(0,target-saved);
    const pct=target>0?Math.min(100,Math.round((saved/target)*100)):0;
    const icon=goalThemeIcon(g.name);
    return `<article class="goal" data-goal-id="${g.id}">
      <div class="goalHeaderRow">
        <div class="goalTitleWrap">
          <span class="goalIconBadge">${icon}</span>
          <div>
            <strong style="font-size:.95rem;">${safe(g.name)}</strong>
            <p class="mut" style="font-size:.74rem;">${left>0?`Faltam ${money(left)}`:'🎉 Meta alcançada!'}</p>
          </div>
        </div>
        <div class="line" style="align-items:center;">
          <span class="tag ok">${pct}%</span>
          <button class="iconBtn ${editing?'active':''}" type="button" data-act="goal-edit" title="Editar objetivo">✎</button>
        </div>
      </div>
      <div class="goalMetaRow" style="margin-top:2px;">
        <strong class="goalMoney">${money(saved)} <span class="mut" style="font-size:.82rem;">de ${money(target)}</span></strong>
        <span class="goalPct">${pct}%</span>
      </div>
      ${editing?`<div class="two" style="margin-top:4px;">
        <input data-f="goal-name" type="text" value="${esc(g.name)}" maxlength="36" />
        <input data-f="goal-target" type="number" step="0.01" inputmode="decimal" value="${target}" />
      </div>`:''}
      <div class="track"><div class="fill goal" style="width:${pct}%"></div></div>
      
      <!-- Quick Aportes Chips -->
      <div class="wrap" style="margin-top:2px;">
        <span class="mini">Aporte Rápido</span>
        <div class="quickChipsRow">
          <button type="button" class="quickActionChip highlight" data-goal-deposit="20" data-goal-id="${g.id}">+R$ 20</button>
          <button type="button" class="quickActionChip highlight" data-goal-deposit="50" data-goal-id="${g.id}">+R$ 50</button>
          <button type="button" class="quickActionChip highlight" data-goal-deposit="100" data-goal-id="${g.id}">+R$ 100</button>
          <button type="button" class="quickActionChip highlight" data-goal-deposit="200" data-goal-id="${g.id}">+R$ 200</button>
        </div>
      </div>

      <div class="goalActionsWrap" style="margin-top:6px;">
        <div class="actionFields">
          <input data-goal-value type="number" step="0.01" inputmode="decimal" placeholder="Outro valor (R$)" />
        </div>
        <div class="actionStack">
          <button class="btn" type="button" data-act="goal-deposit">Aportar</button>
          <button class="danger" type="button" data-act="goal-withdraw">Resgatar</button>
          <button class="ghost" type="button" data-act="goal-yield">Rendimento</button>
        </div>
      </div>
      <button class="danger" type="button" data-act="goal-remove" style="margin-top:4px;">Remover objetivo</button>
    </article>`;
  }).join('');
}

function renderGoalStatement(){
  if(!el.goalStmt) return;
  const editing=Boolean(ui.statement.goal);
  const items=(st.goals||[])
    .reduce((acc,g)=>acc.concat((Array.isArray(g.tx)?g.tx:[]).map(t=>Object.assign({goal:g.name||'Objetivo',goalId:g.id},t))),[])
    .sort((a,b)=>new Date(b.at)-new Date(a.at))
    .slice(0,18);
  const banner=editing?renderStatementModeBanner('Modo edição ativo nos objetivos. Você pode alterar tipo, valor e data antes de salvar.'):'';
  if(!items.length){el.goalStmt.innerHTML=`${banner}<p class="empty">Sem movimentações de objetivos ainda.</p>`;return;}
  el.goalStmt.innerHTML=banner+items.map(t=>{
    const sign=t.type==='withdraw'?'-':'+'; 
    const cls=t.type==='withdraw'?'neg':'pos';
    const label=t.type==='yield'?'Rendimento':(t.type==='deposit'?'Entrada':'Saída');
    const isEditing=isStatementEditorActive('goal','goal',t.id,t.goalId);
    return renderStatementRow({
      section:'goal',
      primaryHtml:`<span class="${cls}">${sign} ${money(t.value)}</span> ${safe(t.goal)} · ${label}`,
      meta:shortDate(t.at),
      editable:editing,
      isEditing:isEditing,
      editorHtml:isEditing?renderStatementEditor({section:'goal',source:'goal',txId:t.id,goalId:t.goalId}):'',
      txId:t.id,
      source:'goal',
      goalId:t.goalId
    });
  }).join('');
}

function goalMove(goal,type,value){
  if(!goal||value<=0) return;
  if(type==='withdraw') goal.saved=Math.max(0,(Number(goal.saved)||0)-value);
  else goal.saved=(Number(goal.saved)||0)+value;
  goal.tx=Array.isArray(goal.tx)?goal.tx:[];
  goal.tx.unshift({id:id(),type,value,at:new Date().toISOString()});
  save(true); renderGoals(); renderGoalStatement(); renderSummary();
}

function renderHero(){
  const cards = getAllCreditCards();
  const used = cards.reduce((s, c) => s + Math.max(0, Number(c && c.used) || 0), 0);
  const reserved = cards.reduce((s, c) => s + Math.max(0, Number(c && c.reserved) || 0), 0);
  const uncovered = cards.reduce((s, c) => s + Math.max(0, (Number(c && c.used) || 0) - (Number(c && c.reserved) || 0)), 0);
  const debtOpen=debtOpenTotal(), coverageRate=used>0?((used-uncovered)/used):1;
  const balance=Number((st.balances&&st.balances.conta&&st.balances.conta.amount)||0);
  const spent=spentToday();

  let risk='Baixo', riskClass='ok';
  if(uncovered>=1200||debtOpen>=2000||balance<0){risk='Alto'; riskClass='hot';}
  else if(uncovered>0||debtOpen>0||coverageRate<0.85){risk='Médio'; riskClass='mid';}

  let mode='EM DIA', modeClass='ok', title='Finanças sob controle', desc=spent>0?`Hoje você já gastou ${money(spent)}. Continue registrando cada saída.`:'Nenhum gasto registrado hoje. Registre cada saída na hora.';
  if(balance<0){
    mode='NEGATIVO'; modeClass='hot';
    title='Conta no vermelho';
    desc=`Seu saldo em conta está em ${money(balance)}. Evite novas saídas até regularizar.`;
  } else if(uncovered>0 && coverageRate<0.35){
    mode='ATENÇÃO'; modeClass='hot';
    title='Fatura do cartão descoberta';
    desc=`Faltam ${money(uncovered)} para cobrir a fatura atual. Reforce a reserva do cartão.`;
  } else if(uncovered>0){
    mode='AJUSTAR'; modeClass='mid';
    title='Complete a reserva do cartão';
    desc=`A reserva cobre ${Math.round(coverageRate*100)}% da fatura. Faltam ${money(uncovered)}.`;
  } else if(debtOpen>0){
    mode='A RECEBER'; modeClass='mid';
    title='Você tem valores a receber';
    desc=`${money(debtOpen)} em aberto com devedores. Vale cobrar hoje.`;
  }

  el.focusPill.className=`focusPill ${modeClass}`;
  el.focusPill.textContent=mode;
  el.heroTitle.textContent=title;
  el.heroDesc.textContent=desc;
  if(el.heroBalance){
    el.heroBalance.textContent=money(balance);
    el.heroBalance.style.color=balance<0?'var(--d)':'var(--p)';
  }
  // Renderizar Saldo Investido no Hero
  const investTotal = Number((st.investments && st.investments.total) || 0);
  if(el.heroInvested){
    if(ui.investExpanded){
      el.heroInvested.textContent = money(investTotal);
    } else {
      el.heroInvested.textContent = formatCompactMoney(investTotal);
    }
    el.heroInvested.style.color = '#00e5ff';
  }
  if(el.heroDebt) el.heroDebt.textContent=money(debtOpen);
  el.heroDebt.style.color=debtOpen>0?'#ffcf5f':'var(--p)';
}


// === NOVO MOTOR DE EXTRATO UNIFICADO (APPLE WALLET / REVOLUT) ===
function allTransactions(){
  const list = [];
  
  // 1. Contas (Conta Principal, Vale1, Vale2)
  (st.tx || []).forEach(t => {
    const isIn = t.type === 'in';
    const isSet = t.type === 'set';
    const diff = (Number(t.value) || 0) - (Number(t.prev) || 0);
    const val = isSet ? Math.abs(diff) : Math.abs(Number(t.value) || 0);
    const sign = isSet ? (diff >= 0 ? '+' : '-') : (isIn ? '+' : '-');
    const accKey = t.account || 'conta';
    const accLabel = (st.balances[accKey] && st.balances[accKey].label) ? st.balances[accKey].label : defLabel(accKey);
    
    let icon = '💸';
    if(accKey === 'vale1') icon = '🛒';
    else if(accKey === 'vale2') icon = '🍽️';
    else if(isIn) icon = '💰';
    
    list.push({
      id: t.id,
      at: t.at,
      value: val,
      sign,
      cls: sign === '+' ? 'pos' : 'neg',
      title: isSet ? `Ajuste ${accLabel}` : (t.category || t.note || (isIn ? 'Entrada' : 'Saída')),
      note: t.note || '',
      category: t.category || (isIn ? 'Entrada' : 'Saída'),
      walletKey: accKey,
      walletLabel: accLabel,
      source: 'wallet',
      icon
    });
  });
  
  // 2. Cartão de Crédito
  getAllCreditCards().forEach((cObj, cIdx) => {
    const cLabel = IS_DEFAULT_USER ? ((cObj && cObj.name) || (cIdx === 1 ? 'INFINIT' : 'AMEX')) : 'Cartão';
    ((cObj && cObj.tx) || []).forEach(t => {
      const isExpense = t.type === 'expense';
      const isPayment = t.type === 'payment';
      const isReserveIn = t.type === 'reserve-in';
      const isReserveOut = t.type === 'reserve-out';
      const sign = (isExpense || isReserveOut) ? '-' : '+';
      let icon = isExpense ? '💳' : (isPayment ? '💵' : '🛡️');
      
      list.push({
        id: t.id,
        at: t.at,
        value: Math.abs(Number(t.value) || 0),
        sign,
        cls: sign === '+' ? 'pos' : 'neg',
        title: t.desc || (isExpense ? 'Gasto no Cartão' : (isPayment ? 'Fatura Paga' : 'Reserva Cartão')),
        note: t.desc || '',
        category: t.category || (isExpense ? 'Crédito' : 'Pagamento'),
        walletKey: 'credit',
        walletLabel: cLabel,
        source: 'credit',
        icon
      });
    });
  });
  
  // 3. Investimentos
  (st.investments && st.investments.history || []).forEach(t => {
    const isSub = t.type === 'sub';
    const sign = isSub ? '-' : '+';
    list.push({
      id: t.id || ('inv-' + (t.at || Math.random())),
      at: t.at,
      value: Math.abs(Number(t.value) || 0),
      sign,
      cls: isSub ? 'neg' : 'pos',
      title: t.note || (isSub ? 'Resgate Investimento' : 'Aporte Investimento'),
      note: t.note || '',
      category: 'Investimentos',
      walletKey: 'invest',
      walletLabel: 'Invest',
      source: 'invest',
      icon: '📈'
    });
  });
  
  // Ordenar decrescente por data/hora
  list.sort((a, b) => new Date(b.at || 0) - new Date(a.at || 0));
  return list;
}

function renderUnifiedStatement(){
  const feedEl = document.getElementById('unifiedStatementFeed');
  const summaryEl = document.getElementById('statementWalletSummary');
  if(!feedEl) return;
  
  const activeWallet = ui.statementWallet || 'all';
  const searchQuery = (ui.statementSearch || '').trim().toLowerCase();
  
  // Atualizar estado das pílulas de carteira
  const pills = document.querySelectorAll('#statementWalletPills .walletPill');
  pills.forEach(p => p.classList.toggle('active', p.dataset.wallet === activeWallet));
  
  let all = allTransactions();
  
  // Filtrar por carteira selecionada
  if(activeWallet !== 'all'){
    all = all.filter(item => item.walletKey === activeWallet);
  }
  
  // Renderizar Mini-Card de Resumo Inteligente da Carteira
  if(summaryEl){
    const now = new Date();
    const curMonthKey = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
    const thisMonthItems = all.filter(item => (item.at || '').slice(0, 7) === curMonthKey);
    
    if(activeWallet === 'all'){
      const inMonth = thisMonthItems.filter(i => i.sign === '+').reduce((s, i) => s + i.value, 0);
      const outMonth = thisMonthItems.filter(i => i.sign === '-').reduce((s, i) => s + i.value, 0);
      const net = inMonth - outMonth;
      summaryEl.innerHTML = `
        <div class="statementSummaryCol">
          <span>Entradas (Mês)</span>
          <strong style="color:#00e5ff;">+${money(inMonth)}</strong>
        </div>
        <div style="width:1px;height:24px;background:rgba(255,255,255,0.08);"></div>
        <div class="statementSummaryCol">
          <span>Saídas (Mês)</span>
          <strong style="color:#ff7d8d;">-${money(outMonth)}</strong>
        </div>
        <div style="width:1px;height:24px;background:rgba(255,255,255,0.08);"></div>
        <div class="statementSummaryCol">
          <span>Balanço</span>
          <strong style="color:${net >= 0 ? '#ff2a55' : '#ff5f70'};">${money(net)}</strong>
        </div>
      `;
    } else if(activeWallet === 'conta'){
      const bal = Number((st.balances && st.balances.conta && st.balances.conta.amount) || 0);
      const outMonth = thisMonthItems.filter(i => i.sign === '-').reduce((s, i) => s + i.value, 0);
      summaryEl.innerHTML = `
        <div class="statementSummaryCol">
          <span>Saldo em Conta</span>
          <strong style="color:#ff2a55;">${money(bal)}</strong>
        </div>
        <div style="width:1px;height:24px;background:rgba(255,255,255,0.08);"></div>
        <div class="statementSummaryCol">
          <span>Saídas no Mês</span>
          <strong style="color:#ff7d8d;">-${money(outMonth)}</strong>
        </div>
      `;
    } else if(activeWallet === 'credit'){
      const cards = getAllCreditCards();
      const used = cards.reduce((s, c) => s + Math.max(0, Number(c && c.used) || 0), 0);
      const falta = cards.reduce((s, c) => s + Math.max(0, (Number(c && c.used) || 0) - (Number(c && c.reserved) || 0)), 0);
      summaryEl.innerHTML = `
        <div class="statementSummaryCol">
          <span>Fatura Atual</span>
          <strong style="color:#b388ff;">${money(used)}</strong>
        </div>
        <div style="width:1px;height:24px;background:rgba(255,255,255,0.08);"></div>
        <div class="statementSummaryCol">
          <span>Falta Cobrir</span>
          <strong style="color:${falta > 0 ? '#ff7d8d' : '#00e5ff'};">${money(falta)}</strong>
        </div>
      `;
    } else if(activeWallet === 'vale1' || activeWallet === 'vale2'){
      const bal = Number((st.balances && st.balances[activeWallet] && st.balances[activeWallet].amount) || 0);
      const outMonth = thisMonthItems.filter(i => i.sign === '-').reduce((s, i) => s + i.value, 0);
      const lbl = activeWallet === 'vale1' ? 'Alelo Alimentação' : 'Alelo Refeição';
      const col = activeWallet === 'vale1' ? '#ff9f43' : '#ff5252';
      summaryEl.innerHTML = `
        <div class="statementSummaryCol">
          <span>Saldo ${lbl}</span>
          <strong style="color:${col};">${money(bal)}</strong>
        </div>
        <div style="width:1px;height:24px;background:rgba(255,255,255,0.08);"></div>
        <div class="statementSummaryCol">
          <span>Gastos no Mês</span>
          <strong style="color:#ff7d8d;">-${money(outMonth)}</strong>
        </div>
      `;
    } else if(activeWallet === 'invest'){
      const tot = Number((st.investments && st.investments.total) || 0);
      const adds = thisMonthItems.filter(i => i.sign === '+').reduce((s, i) => s + i.value, 0);
      summaryEl.innerHTML = `
        <div class="statementSummaryCol">
          <span>Saldo Investido</span>
          <strong style="color:#00e5ff;">${money(tot)}</strong>
        </div>
        <div style="width:1px;height:24px;background:rgba(255,255,255,0.08);"></div>
        <div class="statementSummaryCol">
          <span>Aportes no Mês</span>
          <strong style="color:#00e5ff;">+${money(adds)}</strong>
        </div>
      `;
    }
  }
  
  // Filtrar por busca se digitado
  if(searchQuery){
    all = all.filter(i => {
      return (i.title || '').toLowerCase().includes(searchQuery) ||
             (i.note || '').toLowerCase().includes(searchQuery) ||
             (i.category || '').toLowerCase().includes(searchQuery) ||
             (i.walletLabel || '').toLowerCase().includes(searchQuery) ||
             String(i.value).includes(searchQuery);
    });
  }
  
  // Controle do botão de limpar busca
  const clearBtn = document.getElementById('statementClearSearchBtn');
  if(clearBtn) clearBtn.style.display = searchQuery ? 'block' : 'none';
  
  if(!all.length){
    feedEl.innerHTML = `
      <div class="ft-empty-note" style="margin-top:10px;">
        <span class="emoji">🔍</span>
        <div>Nenhuma movimentação encontrada com os filtros selecionados.</div>
      </div>
    `;
    return;
  }
  
  // Renderizar itens agrupados por data
  let html = '';
  let lastDay = '';
  const todayStr = today();
  const yesterdayStr = (function(){ const d = new Date(); d.setDate(d.getDate() - 1); return d.toISOString().slice(0,10); })();
  
  all.slice(0, 80).forEach((item, index) => {
    const day = (item.at || '').slice(0, 10);
    if(day && day !== lastDay){
      lastDay = day;
      let dayTitle = dateBr(day);
      if(day === todayStr) dayTitle = 'Hoje';
      else if(day === yesterdayStr) dayTitle = 'Ontem';
      html += `<div class="statementDateHeader">${dayTitle}</div>`;
    }
    
    const timeStr = item.at ? shortTime(item.at) : '';
    const noteText = item.note && item.note !== item.title ? ` · ${safe(item.note)}` : '';
    
    html += `
      <div class="feedRow" onclick="openStatementDetailModal('${item.source}', '${item.id}')" title="Toque para ver detalhes ou excluir">
        <div class="feedIcon">${item.icon}</div>
        <div class="feedBody">
          <div class="feedTitle">
            ${safe(item.title)}
            <span class="walletBadge ${item.walletKey}">${item.walletLabel}</span>
          </div>
          <div class="feedSubtitle">${safe(item.category)}${noteText} · ${timeStr}</div>
        </div>
        <div class="feedAmount ${item.cls}">${item.sign} ${money(item.value)}</div>
      </div>
    `;
  });
  
  feedEl.innerHTML = html;
}

// Modal de Detalhes e Ações
function openStatementDetailModal(source, txId){
  const all = allTransactions();
  const item = all.find(i => i.source === source && String(i.id) === String(txId));
  if(!item) return;
  
  const content = document.getElementById('stmtDetailContent');
  const overlay = document.getElementById('stmtDetailOverlay');
  if(!content || !overlay) return;
  
  const fullDateStr = item.at ? new Date(item.at).toLocaleString('pt-BR') : '';
  
  content.innerHTML = `
    <div style="display:flex;align-items:center;gap:12px;margin-bottom:16px;">
      <div class="feedIcon" style="width:48px;height:48px;font-size:1.4rem;">${item.icon}</div>
      <div>
        <div style="font-size:1.1rem;font-weight:800;color:#fff;">${safe(item.title)}</div>
        <div class="feedAmount ${item.cls}" style="font-size:1.35rem;margin-top:2px;">${item.sign} ${money(item.value)}</div>
      </div>
    </div>
    
    <div style="background:rgba(255,255,255,0.03);border:1px solid rgba(255,255,255,0.07);border-radius:14px;padding:12px 14px;display:flex;flex-direction:column;gap:8px;font-size:.82rem;">
      <div style="display:flex;justify-content:space-between;"><span style="color:var(--mut);">Carteira:</span><strong>${item.walletLabel}</strong></div>
      <div style="display:flex;justify-content:space-between;"><span style="color:var(--mut);">Categoria:</span><strong>${safe(item.category)}</strong></div>
      <div style="display:flex;justify-content:space-between;"><span style="color:var(--mut);">Data & Hora:</span><span>${fullDateStr}</span></div>
      ${item.note ? `<div style="display:flex;justify-content:space-between;"><span style="color:var(--mut);">Descrição/Nota:</span><span>${safe(item.note)}</span></div>` : ''}
    </div>
    
    <div style="display:flex;gap:10px;margin-top:16px;">
      <button type="button" class="btn danger" style="flex:1;background:rgba(255,95,112,0.18);border-color:rgba(255,95,112,0.35);color:#ff7d8d;font-weight:700;" onclick="deleteStatementItemFromModal('${item.source}', '${item.id}')">🗑️ Excluir Lançamento</button>
      <button type="button" class="btn ghost" onclick="closeStatementDetailModal()">Fechar</button>
    </div>
  `;
  
  overlay.style.display = 'flex';
  overlay.classList.add('open');
  overlay.setAttribute('aria-hidden', 'false');
}

function closeStatementDetailModal(){
  const overlay = document.getElementById('stmtDetailOverlay');
  if(overlay){
    overlay.classList.remove('open');
    overlay.setAttribute('aria-hidden', 'true');
    setTimeout(() => {
      if(!overlay.classList.contains('open')) overlay.style.display = 'none';
    }, 260);
  }
}

function deleteStatementItemFromModal(source, txId){
  if(confirm('Tem certeza que deseja excluir este lançamento? Se pertencer à conta, o saldo será estornado.')){
    closeStatementDetailModal();
    if(source === 'invest'){
      if(st.investments && Array.isArray(st.investments.history)){
        const item = st.investments.history.find(t => String(t.id || '') === String(txId) || ('inv-' + (t.at || '')) === String(txId));
        if(item){
          const oldTotal = Number(st.investments.total || 0);
          if(item.type === 'add') st.investments.total = Math.max(0, oldTotal - item.value);
          else if(item.type === 'sub') st.investments.total = oldTotal + item.value;
          st.investments.history = st.investments.history.filter(t => t !== item);
        }
      }
      save();
      renderAll();
      showToast('Lançamento excluído com sucesso!', 'ok');
    } else {
      removeStatementTransaction(source, txId, '');
      showToast('Lançamento excluído com sucesso!', 'ok');
    }
  }
}

function initStatementWalletBindings(){
  // Clique nas pílulas de carteira
  const pillsContainer = document.getElementById('statementWalletPills');
  if(pillsContainer){
    pillsContainer.addEventListener('click', e => {
      const btn = e.target.closest('.walletPill');
      if(!btn) return;
      ui.statementWallet = btn.dataset.wallet;
      renderUnifiedStatement();
      haptic('light');
    });
  }
  
  // Campo de busca em tempo real
  const searchInput = document.getElementById('statementSearchInput');
  const clearBtn = document.getElementById('statementClearSearchBtn');
  if(searchInput){
    searchInput.addEventListener('input', e => {
      ui.statementSearch = e.target.value;
      renderUnifiedStatement();
    });
  }
  if(clearBtn){
    clearBtn.addEventListener('click', () => {
      if(searchInput) searchInput.value = '';
      ui.statementSearch = '';
      renderUnifiedStatement();
    });
  }
  
  // Fechar modal
  const closeBtn = document.getElementById('closeStmtDetailBtn');
  const overlay = document.getElementById('stmtDetailOverlay');
  if(closeBtn) closeBtn.addEventListener('click', closeStatementDetailModal);
  if(overlay) overlay.addEventListener('click', e => {
    if(e.target === overlay) closeStatementDetailModal();
  });
}

function renderSummary(){
  const total=st.habits.length, done=st.habits.filter(h=>h.done).length, p=total?Math.round(done/total*100):0, spent=spentToday();
  const cards = getAllCreditCards();
  const cardOpen = cards.reduce((s, c) => s + Math.max(0, Number(c && c.used) || 0), 0);
  const reserved = cards.reduce((s, c) => s + Math.max(0, Number(c && c.reserved) || 0), 0);
  const uncovered = cards.reduce((s, c) => s + Math.max(0, (Number(c && c.used) || 0) - (Number(c && c.reserved) || 0)), 0);
  const debtOpen=debtOpenTotal(), coverageRate=cardOpen>0?((cardOpen-uncovered)/cardOpen):1;
  const savedGoals=goalsTotalSaved();
  el.sPercent.textContent=`${p}%`; el.sHabits.textContent=`${done} / ${total}`; el.sSpent.textContent=money(spent);
  el.sCard.textContent=money(cardOpen); el.sDebt.textContent=money(debtOpen); el.sGoals.textContent=money(savedGoals);
  renderHero();
  renderFiveDayStatement();
  renderCharts();

  if(cardOpen>0&&coverageRate<0.35){el.sStatus.textContent='Atenção no cartão';el.sMsg.textContent='Sua reserva cobre pouco da fatura atual. Reforce esse saldo.';}
  else if(uncovered>0){el.sStatus.textContent='Reserva parcial';el.sMsg.textContent=`Faltam ${money(uncovered)} para cobrir toda a fatura.`;}
  else if(debtOpen>0){el.sStatus.textContent='Cobrança pendente';el.sMsg.textContent='Você tem valores a receber. Priorize as cobranças do dia.';}
  else if(spent>0){el.sStatus.textContent='Em dia';el.sMsg.textContent='Fatura coberta e nada pendente. Só segue registrando os gastos.';}
  else{el.sStatus.textContent='Tudo certo';el.sMsg.textContent='Fatura coberta, nada a receber e nenhum gasto hoje.';}
}

function rotateDay(){
  const t=today(); if(!st.lastDate){st.lastDate=t;writeStoredState(JSON.stringify(st));return;} if(st.lastDate===t)return;
  const gap=days(st.lastDate,t); if(gap>1||(gap===1&&!st.routineDone)) st.streak=0;
  st.habits=st.habits.map(h=>Object.assign({},h,{done:false})); st.routineDone=false; st.lastDate=t;
  if(focusTick){clearInterval(focusTick); focusTick=null;}
  st.focusSession.running=false;
  st.focusSession.secondsLeft=1500;
  writeStoredState(JSON.stringify(st));
}

function spentToday(){
  const t=today();
  const walletOut=st.tx.filter(x=>x.type==='out'&&dateKey(x.at)===t).reduce((a,x)=>a+x.value,0);
  const cardOut=getAllCreditCards().reduce((sum,c)=>sum+((c&&c.tx)||[]).filter(x=>x.type==='expense'&&dateKey(x.at)===t).reduce((a,x)=>a+x.value,0),0);
  return walletOut+cardOut;
}
function debtOpenTotal(){return st.debtors.filter(x=>!x.paid&&shouldShowDebtorNow(x)).reduce((a,x)=>a+debtorRemainingAmount(x),0);}
function goalsTotalSaved(){return (st.goals||[]).reduce((a,g)=>a+Math.max(0,Number(g.saved)||0),0);}
function isStatementEditorActive(section,source,txId,goalId){
  return Boolean(
    ui.statementEditor &&
    ui.statementEditor.section===section &&
    ui.statementEditor.source===source &&
    ui.statementEditor.txId===txId &&
    (ui.statementEditor.goalId||'')===(goalId||'')
  );
}
function renderStatementModeBanner(message){
  return `<div class="statementModeBanner">${safe(message)}</div>`;
}
function renderStatementControls(){
  const toggles=el.statementPage ? el.statementPage.querySelectorAll('[data-statement-toggle]') : [];
  for(var i=0;i<toggles.length;i++){
    const btn=toggles[i];
    const key=btn.getAttribute('data-statement-toggle');
    const active=Boolean(ui.statement[key]);
    setActive(btn,active);
    btn.textContent=active?'Encerrar edição':'Editar transações';
  }
}
function statementField(label, html){
  return `<label class="statementField"><span>${safe(label)}</span>${html}</label>`;
}
function toDateTimeLocal(value){
  const date=new Date(value||Date.now());
  if(Number.isNaN(date.getTime())) return '';
  const pad=num=>String(num).padStart(2,'0');
  return `${date.getFullYear()}-${pad(date.getMonth()+1)}-${pad(date.getDate())}T${pad(date.getHours())}:${pad(date.getMinutes())}`;
}
function fromDateTimeLocal(value,fallback){
  if(!value) return fallback||new Date().toISOString();
  const date=new Date(value);
  return Number.isNaN(date.getTime())?(fallback||new Date().toISOString()):date.toISOString();
}
function findCreditTransactionAndCard(txId){
  const cards = getAllCreditCards();
  for(let i=0;i<cards.length;i++){
    const c = cards[i];
    const tx = (c && c.tx || []).find(t=>String(t.id)===String(txId));
    if(tx) return {tx, card: c};
  }
  return null;
}
function statementTarget(source,txId,goalId){
  if(source==='wallet'){
    const tx=st.tx.find(t=>t.id===txId);
    return tx?{tx}:null;
  }
  if(source==='credit'){
    return findCreditTransactionAndCard(txId);
  }
  if(source==='goal'){
    const goal=(st.goals||[]).find(g=>g.id===goalId);
    if(!goal||!Array.isArray(goal.tx)) return null;
    const tx=goal.tx.find(t=>t.id===txId);
    return tx?{tx,goal}:null;
  }
  return null;
}
function renderStatementEditor(opts){
  const target=statementTarget(opts.source,opts.txId,opts.goalId);
  if(!target||!target.tx) return '';
  const tx=target.tx;
  const goalAttr=opts.goalId?` data-goal-id="${esc(opts.goalId)}"`:'';
  const sectionAttr=` data-statement-section="${esc(opts.section)}"`;
  const commonDate=statementField('Data e hora',`<input data-edit-field="at" type="datetime-local" value="${esc(toDateTimeLocal(tx.at))}" />`);
  let fields='';
  let hint='Salve para recalcular o extrato e os totais desta seção.';

  if(opts.source==='wallet'){
    const accountOptions=Object.entries(st.balances||{}).map(([key,item])=>`<option value="${esc(key)}"${key===tx.account?' selected':''}>${safe(item && item.label ? item.label : defLabel(key))}</option>`).join('');
    const typeOptions=[
      {value:'in',label:'Entrada'},
      {value:'out',label:'Saída'},
      {value:'set',label:'Definir saldo'}
    ].map(item=>`<option value="${item.value}"${item.value===tx.type?' selected':''}>${item.label}</option>`).join('');
    fields=[
      statementField('Conta',`<select data-edit-field="account">${accountOptions}</select>`),
      statementField('Tipo',`<select data-edit-field="type">${typeOptions}</select>`),
      statementField('Valor',`<input data-edit-field="value" type="number" step="0.01" inputmode="decimal" value="${esc(Number(tx.value)||0)}" />`),
      statementField('Descrição / categoria',`<input data-edit-field="note" type="text" maxlength="42" value="${esc(tx.note||tx.category||'')}" />`),
      commonDate
    ].join('');
    hint='Edite conta, tipo, valor, descrição e data. Os saldos das carteiras serão recalculados ao salvar.';
  }else if(opts.source==='credit'){
    const typeOptions=[
      {value:'expense',label:'Gasto'},
      {value:'payment',label:'Pagamento'},
      {value:'reserve-in',label:'Entrada reserva'},
      {value:'reserve-out',label:'Saída reserva'}
    ].map(item=>`<option value="${item.value}"${item.value===tx.type?' selected':''}>${item.label}</option>`).join('');
    fields=[
      statementField('Tipo',`<select data-edit-field="type">${typeOptions}</select>`),
      statementField('Valor',`<input data-edit-field="value" type="number" step="0.01" inputmode="decimal" value="${esc(Number(tx.value)||0)}" />`),
      statementField('Descrição / categoria',`<input data-edit-field="desc" type="text" maxlength="42" value="${esc(tx.desc||tx.category||'')}" />`),
      commonDate
    ].join('');
    hint='Edite o lançamento do cartão e salve para atualizar fatura e reserva automaticamente.';
  }else if(opts.source==='goal'){
    const typeOptions=[
      {value:'deposit',label:'Entrada'},
      {value:'withdraw',label:'Saída'},
      {value:'yield',label:'Rendimento'}
    ].map(item=>`<option value="${item.value}"${item.value===tx.type?' selected':''}>${item.label}</option>`).join('');
    fields=[
      statementField('Objetivo',`<input type="text" value="${esc(target.goal && target.goal.name ? target.goal.name : 'Objetivo')}" readonly />`),
      statementField('Tipo',`<select data-edit-field="type">${typeOptions}</select>`),
      statementField('Valor',`<input data-edit-field="value" type="number" step="0.01" inputmode="decimal" value="${esc(Number(tx.value)||0)}" />`),
      commonDate
    ].join('');
    hint='A movimentação do objetivo será recalculada com o novo tipo, valor e data.';
  }else{
    return '';
  }

  return `<div class="statementEditor">
    <div class="statementEditorGrid">${fields}</div>
    <div class="statementEditorHint">${safe(hint)}</div>
    <div class="statementEditorActions">
      <button type="button" class="ghost" data-tx-cancel="${esc(opts.txId)}" data-source="${esc(opts.source)}"${sectionAttr}${goalAttr}>Cancelar</button>
      <button type="button" class="btn" data-tx-save="${esc(opts.txId)}" data-source="${esc(opts.source)}"${sectionAttr}${goalAttr}>Salvar ajustes</button>
    </div>
  </div>`;
}
function renderStatementRow(opts){
  opts=opts||{};
  const editable=Boolean(opts.editable&&opts.txId&&opts.source);
  const editing=Boolean(opts.isEditing);
  const secondary=opts.secondaryHtml?`<span class="statementSecondary">${opts.secondaryHtml}</span>`:'';
  const goalAttr=opts.goalId?` data-goal-id="${esc(opts.goalId)}"`:'';
  const sectionAttr=opts.section?` data-statement-section="${esc(opts.section)}"`:'';
  return `<div class="statementRow${editing?' editing':''}">
    <div class="statementBody">
      <span class="statementPrimary">${opts.primaryHtml||''}</span>
      ${secondary}
    </div>
    <div class="statementAside">
      <span class="statementMeta">${safe(opts.meta||'')}</span>
      ${editable?`<div class="statementActions">
        <button type="button" class="iconBtn statementEditAction${editing?' active':''}" title="Editar transação" data-tx-edit="${esc(opts.txId)}" data-source="${esc(opts.source)}"${sectionAttr}${goalAttr}>✎</button>
        <button type="button" class="iconBtn danger statementDelete" title="Apagar transação" data-tx-del="${esc(opts.txId)}" data-source="${esc(opts.source)}"${goalAttr}>✕</button>
      </div>`:''}
    </div>
    ${editing&&opts.editorHtml?`<div class="statementEditorWrap">${opts.editorHtml}</div>`:''}
  </div>`;
}
function parseEditorValue(root,field){
  const node=root ? root.querySelector(`[data-edit-field="${field}"]`) : null;
  return node ? node.value : '';
}
function saveStatementEdit(section,source,txId,goalId,trigger){
  const row=trigger ? trigger.closest('.statementRow') : null;
  const valueRaw=parseFloat(String(parseEditorValue(row,'value')||'').replace(',','.'));
  const value=Number.isFinite(valueRaw)?Math.abs(valueRaw):0;
  if(value<=0){
    showToast('Informe um valor maior que zero para salvar a transação.','warn');
    return;
  }

  if(source==='wallet'){
    const tx=st.tx.find(item=>item.id===txId);
    if(!tx) return;
    const baselines=captureWalletBaselines();
    const account=parseEditorValue(row,'account');
    const type=parseEditorValue(row,'type');
    tx.account=st.balances[account]?account:tx.account;
    tx.type=['in','out','set'].includes(type)?type:tx.type;
    tx.value=value;
    tx.note=txt(parseEditorValue(row,'note'),42);
    tx.at=fromDateTimeLocal(parseEditorValue(row,'at'),tx.at);
    const meta=categoryMeta(tx.note,tx.type==='set'?'Ajuste manual':'Sem categoria');
    tx.category=meta.label;
    tx.categoryKey=meta.key;
    recomputeWalletBalances(baselines);
  }else if(source==='credit'){
    const found = findCreditTransactionAndCard(txId);
    if(!found || !found.tx) return;
    const tx = found.tx;
    const type=parseEditorValue(row,'type');
    tx.type=['expense','payment','reserve-in','reserve-out'].includes(type)?type:tx.type;
    tx.value=value;
    tx.desc=txt(parseEditorValue(row,'desc'),42);
    tx.at=fromDateTimeLocal(parseEditorValue(row,'at'),tx.at);
    const fallback=tx.type==='expense'?'Sem categoria':(tx.type==='payment'?'Pagamento cartao':'Reserva cartao');
    const meta=categoryMeta(tx.desc,fallback);
    tx.category=meta.label;
    tx.categoryKey=meta.key;
    recomputeCreditState(found.card);
  }else if(source==='goal'){
    const goal=(st.goals||[]).find(item=>item.id===goalId);
    if(!goal||!Array.isArray(goal.tx)) return;
    const tx=goal.tx.find(item=>item.id===txId);
    if(!tx) return;
    const type=parseEditorValue(row,'type');
    tx.type=['deposit','withdraw','yield'].includes(type)?type:tx.type;
    tx.value=value;
    tx.at=fromDateTimeLocal(parseEditorValue(row,'at'),tx.at);
    recomputeGoalSaved(goal);
  }else{
    return;
  }

  ui.statementEditor=null;
  save(true);
  renderAll();
}
function removeStatementTransaction(source,txId,goalId){
  if(!source||!txId) return;
  if(source==='wallet'){
    const baselines=captureWalletBaselines();
    const existing=st.tx.find(t=>t.id===txId);
    if(!existing) return;
    if(existing.debtorId){
      const debtor=st.debtors.find(d=>d.id===existing.debtorId);
      if(debtor){debtor.paid=false; debtor.paidAt='';}
    }
    if(existing.myDebtId){
      const myDebt=(st.myDebts||[]).find(d=>d.id===existing.myDebtId);
      if(myDebt){
        const inst=debtInstallments(myDebt);
        const removedInstallment=Math.max(0,parseInt(existing.myDebtInstallment||'0',10)||0);
        const fallbackPaid=debtPaidInstallments(myDebt);
        const oldPaid=fallbackPaid;
        myDebt.installmentsPaid=Math.max(0,Math.min(inst,removedInstallment ? removedInstallment-1 : fallbackPaid-1));
        if(IS_DEFAULT_USER && myDebt.payDate && inst>1 && myDebt.installmentsPaid<oldPaid){
          myDebt.payDate=advancePayDateByMonths(myDebt.payDate, myDebt.installmentsPaid-oldPaid);
        }
        myDebt.paid=myDebt.installmentsPaid>=inst;
        if(!myDebt.paid) myDebt.paidAt='';
      }
    }
    st.tx=st.tx.filter(t=>t.id!==txId);
    recomputeWalletBalances(baselines);
  }else if(source==='credit'){
    const found = findCreditTransactionAndCard(txId);
    if(!found || !found.card) return;
    found.card.tx=(found.card.tx||[]).filter(t=>String(t.id)!==String(txId));
    recomputeCreditState(found.card);
  }else if(source==='goal'){
    const goal=st.goals.find(g=>g.id===goalId);
    if(!goal||!Array.isArray(goal.tx)||!goal.tx.some(t=>t.id===txId)) return;
    goal.tx=goal.tx.filter(t=>t.id!==txId);
    recomputeGoalSaved(goal);
  }else{
    return;
  }
  if(ui.statementEditor && ui.statementEditor.source===source && ui.statementEditor.txId===txId && (ui.statementEditor.goalId||'')===(goalId||'')){
    ui.statementEditor=null;
  }
  save(true);
  renderAll();
}
function sortTransactionsAsc(items){
  return (Array.isArray(items)?items:[]).slice().sort((a,b)=>new Date(a.at)-new Date(b.at));
}
function sortTransactionsDesc(items){
  return (Array.isArray(items)?items:[]).slice().sort((a,b)=>new Date(b.at)-new Date(a.at));
}
function captureWalletBaselines(){
  const baselines={};
  Object.keys(st.balances||{}).forEach(key=>{
    baselines[key]=Number((st.balances[key]||{}).amount)||0;
  });
  (st.tx||[]).forEach(t=>{
    if(!t||!t.account||!Object.prototype.hasOwnProperty.call(baselines,t.account)) return;
    if(t.type==='set') baselines[t.account]-=(Number(t.value)||0)-(Number(t.prev)||0);
    else if(t.type==='in') baselines[t.account]-=Number(t.value)||0;
    else if(t.type==='out') baselines[t.account]+=Number(t.value)||0;
  });
  return baselines;
}
function recomputeWalletBalances(baselines){
  const seed=baselines||captureWalletBaselines();
  Object.keys(st.balances||{}).forEach(key=>{
    st.balances[key].amount=Number(seed[key])||0;
  });
  sortTransactionsAsc(st.tx).forEach(t=>{
    if(!t||!st.balances[t.account]) return;
    if(t.type==='set'){
      t.prev=Number(st.balances[t.account].amount)||0;
      st.balances[t.account].amount=Number(t.value)||0;
    }
    else if(t.type==='in') st.balances[t.account].amount += Number(t.value)||0;
    else if(t.type==='out') st.balances[t.account].amount -= Number(t.value)||0;
  });
}
function recomputeCreditState(targetCard){
  const cardsToRecompute = targetCard ? [targetCard] : getAllCreditCards();
  cardsToRecompute.forEach(c => {
    if(!c) return;
    c.used=0;
    c.reserved=0;
    sortTransactionsAsc(c.tx).forEach(t=>{
      const value=Math.abs(Number(t.value)||0);
      if(t.type==='expense') c.used += value;
      else if(t.type==='payment') c.used=Math.max(0,c.used-value);
      else if(t.type==='reserve-in') c.reserved += value;
      else if(t.type==='reserve-out') c.reserved=Math.max(0,c.reserved-value);
    });
  });
}
function recomputeGoalSaved(goal){
  if(!goal) return;
  goal.saved=0;
  sortTransactionsAsc(goal.tx).forEach(t=>{
    const value=Math.abs(Number(t.value)||0);
    if(t.type==='withdraw') goal.saved=Math.max(0,goal.saved-value);
    else goal.saved += value;
  });
}
function goalsWeekYield(){
  const start=startOfWeek(new Date());
  return (st.goals||[]).reduce((sum,g)=>{
    const tx=Array.isArray(g.tx)?g.tx:[];
    return sum+tx.filter(t=>t.type==='yield'&&new Date(t.at)>=start).reduce((a,t)=>a+(Number(t.value)||0),0);
  },0);
}
function normalizeSkills(sk){
  const s=sk||{};
  return {
    estudar:Math.max(0,Number(s.estudar)||0),
    treinar:Math.max(0,Number(s.treinar)||0),
    trabalhar:Math.max(0,Number(s.trabalhar)||0)
  };
}
function detectSkill(name){
  const n=String(name||'').toLowerCase();
  if(n.includes('estud')) return 'estudar';
  if(n.includes('trein')||n.includes('academ')||n.includes('exerc')) return 'treinar';
  if(n.includes('trabalh')||n.includes('job')||n.includes('servi')) return 'trabalhar';
  return '';
}
function adjustSkillXp(skill,delta){
  if(!skill) return;
  st.skills=normalizeSkills(st.skills);
  st.skills[skill]=Math.max(0,(Number(st.skills[skill])||0)+delta);
}
function flash(node,type){if(!node)return;const c=type==='in'?'flashIn':'flashOut';node.classList.remove('flashIn','flashOut');void node.offsetWidth;node.classList.add(c);}
function debtorMonthValue(payDate){
  if(!payDate||!/^\d{4}-\d{2}-\d{2}$/.test(payDate)) return 0;
  return parseInt(payDate.slice(0,4)+payDate.slice(5,7),10);
}
function currentMonthValue(){
  const now=today();
  return parseInt(now.slice(0,4)+now.slice(5,7),10);
}
function shouldShowDebtorNow(debtor){
  if(!debtor||!debtor.payDate) return true;
  return debtorMonthValue(debtor.payDate)<=currentMonthValue();
}
function compareDebtorMonth(a,b){
  const monthA=debtorMonthValue(a.payDate);
  const monthB=debtorMonthValue(b.payDate);
  return monthA-monthB;
}
function normalizeCategoryKey(value){
  return String(value||'')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g,'')
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g,' ')
    .replace(/\s+/g,' ')
    .trim();
}
function titleizeCategory(key){
  const lowers={de:1,da:1,do:1,das:1,dos:1,e:1,em:1,para:1,pra:1,pro:1,no:1,na:1,nos:1,nas:1};
  return String(key||'').split(' ').filter(Boolean).map((word,index)=>index&&lowers[word]?word:(word.charAt(0).toUpperCase()+word.slice(1))).join(' ');
}
function categoryMeta(rawValue,fallback){
  const key=normalizeCategoryKey(rawValue)||normalizeCategoryKey(fallback)||'sem categoria';
  return {key:key.slice(0,48),label:(titleizeCategory(key)||fallback||'Sem categoria').slice(0,42)};
}
function normalizeWalletTxEntry(item){
  item=item||{};
  const note=txt(item.note||'',60);
  const meta=categoryMeta(item.category||note,item.type==='set'?'Ajuste manual':'Sem categoria');
  return Object.assign({},item,{note,category:meta.label,categoryKey:meta.key,prev:Number(item.prev)||0,value:Number(item.value)||0,debtorId:item.debtorId?String(item.debtorId):'',myDebtId:item.myDebtId?String(item.myDebtId):'',myDebtInstallment:Math.max(0,parseInt(item.myDebtInstallment||'0',10)||0)});
}
function normalizeCreditTxEntry(item){
  item=item||{};
  const desc=txt(item.desc||'',60);
  const fallback=item.type==='payment'?'Pagamento cartao':'Reserva cartao';
  const meta=categoryMeta(item.category||desc,item.type==='expense'?'Sem categoria':fallback);
  return Object.assign({},item,{desc,category:meta.label,categoryKey:meta.key,value:Number(item.value)||0});
}
function normalizeDebtorEntry(item){
  item=item||{};
  const installments=Math.min(999,Math.max(1,parseInt(item.installments||'1',10)||1));
  let paid=Boolean(item.paid);
  const rawAmount=Math.max(0,Number(item.amount)||0);
  const rawInstVal=Number(item.installmentValue);
  const installmentValue=Number.isFinite(rawInstVal)&&rawInstVal>0?rawInstVal:roundMoneyValue(installments>1&&rawAmount>0?rawAmount/installments:rawAmount);
  const reason=['card','loan','split','other'].includes(item.reason)?item.reason:'other';
  const phone=String(item.phone||'').replace(/\D/g,'').slice(0,15);
  const lastChargedAt=item.lastChargedAt||'';
  const charges=Array.isArray(item.charges)?item.charges.map(String).slice(-20):[];
  let payments=[];
  if(Array.isArray(item.payments)){
    payments=item.payments.filter(p=>p&&Number(p.value)>0).map(p=>({
      id:p.id||id(),
      value:roundMoneyValue(p.value),
      at:p.at||new Date().toISOString(),
      account:['conta','vale1','vale2','amex'].includes(p.account)?p.account:'conta',
      txId:p.txId||''
    }));
  }
  const totalPaid=payments.reduce((s,p)=>s+p.value,0);
  let installmentsPaid=Math.max(0,Math.min(installments,parseInt(item.installmentsPaid||String(paid?installments:0),10)||0));
  if(payments.length>0){
    paid=rawAmount>0 && totalPaid>=(rawAmount-0.01);
    installmentsPaid=paid?installments:Math.min(installments,installmentValue>0?Math.floor((totalPaid+0.01)/installmentValue):0);
  } else if(paid && installmentsPaid<installments){
    installmentsPaid=installments;
  }
  return Object.assign({},item,{
    id:item.id||id(),
    name:txt(item.name||'',30),
    amount:rawAmount,
    installmentValue:installmentValue,
    installments:installments,
    installmentsPaid:installmentsPaid,
    reason:reason,
    phone:phone,
    lastChargedAt:lastChargedAt,
    charges:charges,
    payments:payments,
    note:txt(item.note||'',50),
    payDate:item.payDate||'',
    paid:paid||installmentsPaid>=installments,
    paidAt:item.paidAt||'',
    at:item.at||new Date().toISOString()
  });
}

function normalizeDebtEntry(item){
  item=item||{};
  const installments=Math.min(999,Math.max(1,parseInt(item.installments||'1',10)||1));
  const paid=Boolean(item.paid);
  const installmentsPaid=Math.max(0,Math.min(installments,parseInt(item.installmentsPaid||String(paid?installments:0),10)||0));
  const rawInstallmentValue=Number(item.installmentValue);
  const rawAmount=Math.max(0,Number(item.amount)||0);
  const installmentValue=Math.max(0,Number.isFinite(rawInstallmentValue)&&rawInstallmentValue>0 ? rawInstallmentValue : (installments>1 ? rawAmount/installments : rawAmount));
  const reason=['house','loan','card','service','other'].includes(item.reason)?item.reason:'house';
  const payments=Array.isArray(item.payments)?item.payments.map(p=>({
    id:p.id||id(),
    value:Math.max(0,Number(p.value)||0),
    account:['conta','vale1','vale2','none'].includes(p.account)?p.account:'conta',
    at:p.at||new Date().toISOString()
  })).filter(p=>p.value>0):[];
  return Object.assign({},item,{
    id:item.id||id(),
    name:txt(item.name||'',30),
    amount:installmentValue,
    installmentValue:installmentValue,
    installments:installments,
    installmentsPaid:paid&&installmentsPaid<installments?installments:installmentsPaid,
    note:txt(item.note||'',50),
    payDate:item.payDate||'',
    paid:paid||installmentsPaid>=installments,
    paidAt:item.paidAt||'',
    reason,
    payments
  });
}
function pageFromHash(){
  const raw=String(window.location.hash||'').replace('#','');
  return ['home','credit','debts','goals','statement'].includes(raw)?raw:'home';
}
function syncPageFromHash(){
  ui.page=pageFromHash();
}
function syncHash(page){
  const next='#'+page;
  if(window.location.hash===next) return;
  try{
    if(window.history && window.history.replaceState) window.history.replaceState(null,'',next);
    else window.location.hash=next;
  }catch(err){
    window.location.hash=next;
  }
}
function scrollTopSafe(){
  try{ window.scrollTo({top:0,behavior:'smooth'}); }
  catch(err){ window.scrollTo(0,0); }
}
function scrollNodeIntoView(node){
  if(!node) return;
  try{ node.scrollIntoView({behavior:'smooth',block:'center'}); }
  catch(err){
    try{ node.scrollIntoView(true); }
    catch(err2){}
  }
}
function normalizeLoadedState(p){
  p=p||{};
  const parsedCredit = p.credit || {};
  const parsedCreditName = txt(parsedCredit.name || '',30);
  const creditName=parsedCreditName==='Cartão Prime'||!parsedCreditName?DEF.credit.name:parsedCredit.name;
  const parsedCredit2 = p.credit2 || {};
  const parsedCredit2Name = txt(parsedCredit2.name || '',30);
  const credit2Name=(!parsedCredit2Name || parsedCredit2Name==='Cartão 2')?(DEF.credit2 && DEF.credit2.name ? DEF.credit2.name : 'INFINIT'):parsedCredit2Name;
  const defBalancesClone = JSON.parse(JSON.stringify(DEF.balances || {}));
  const incomingBalancesClone = JSON.parse(JSON.stringify(p.balances || {}));
  const base=Object.assign({},DEF,p,{appName:DEF.appName});
  return Object.assign(base,{
    habits:Array.isArray(p.habits)?p.habits.map(h=>Object.assign({},h,{date:h.date||today()})):JSON.parse(JSON.stringify(DEF.habits||[])),
    balances:Object.assign({},defBalancesClone,incomingBalancesClone),
    tx:Array.isArray(p.tx)?p.tx.map(normalizeWalletTxEntry):[],
    credit:Object.assign({},JSON.parse(JSON.stringify(DEF.credit||{})),parsedCredit,{name:creditName,reserved:Math.max(0,Number(parsedCredit.reserved)||0),tx:Array.isArray(parsedCredit.tx)?parsedCredit.tx.map(normalizeCreditTxEntry):[]}),
    credit2:Object.assign({},JSON.parse(JSON.stringify(DEF.credit2||{name:'INFINIT',used:0,reserved:0,tx:[]})),parsedCredit2,{name:credit2Name,used:Math.max(0,Number(parsedCredit2.used)||0),reserved:Math.max(0,Number(parsedCredit2.reserved)||0),tx:Array.isArray(parsedCredit2.tx)?parsedCredit2.tx.map(normalizeCreditTxEntry):[]}),
    debtors:Array.isArray(p.debtors)?p.debtors.map(normalizeDebtorEntry):[],
    myDebts:Array.isArray(p.myDebts)?p.myDebts.map(normalizeDebtEntry):[],
    routineLog:Array.isArray(p.routineLog)?p.routineLog:[],
    skills:normalizeSkills(p.skills),
    goals:Array.isArray(p.goals)?p.goals.map(g=>({id:g.id||id(),name:g.name||'Objetivo',target:Number(g.target)||0,saved:Number(g.saved)||0,tx:Array.isArray(g.tx)?g.tx:[]})):[],
    investments:(p.investments && typeof p.investments==='object' && !Array.isArray(p.investments)) ? JSON.parse(JSON.stringify(p.investments)) : JSON.parse(JSON.stringify(DEF.investments||{total:0,history:[]})),
    dailyStats:typeof p.dailyStats==='object'&&p.dailyStats?p.dailyStats:{},
    focusSession:Object.assign({},DEF.focusSession,p.focusSession||{}),
    lastDate:p.lastDate||today()
  });
}
async function requestApi(path, options){
  if(!API_BASE) throw new Error('no_api_base');
  const req=Object.assign({},options||{});
  req.headers=Object.assign({'Content-Type':'application/json'},(options&&options.headers)||{});
  req.credentials='same-origin';
  const res=await fetch(API_BASE+path,req);
  if(res.status===401){
    clearStoredState();
    window.location.replace(loginLocation());
    throw new Error('unauthorized');
  }
  if(!res.ok) throw new Error('api_unavailable');
  return res.json();
}
function publishChannelsText(notifications){
  notifications=notifications||{};
  const labelMap={sent:'enviado',unconfigured:'off',no_chat:'sem chat',failed:'falhou',idle:'aguardando'};
  const telegram=labelMap[notifications.telegram]||'aguardando';
  const discord=labelMap[notifications.discord]||'aguardando';
  return `Telegram ${telegram} · Discord ${discord}`;
}
function publishReasonText(reason){
  const reasonMap={manual:'manual',close:'fechamento',autosave:'autosave',sync:'sync'};
  return reasonMap[reason]||'sync';
}
function publishStatusText(){
  if(publishSync.busy) return 'Sincronizando painel...';
  if(publishSync.lastError) return 'Falha ao publicar';
  if(publishSync.version>0){
    return `Link v${publishSync.version} sincronizado`;
  }
  return 'Link pronto para publicar';
}
function publishStampText(){
  if(publishSync.busy) return 'Sincronizando link e notificações do telefone.';
  if(publishSync.lastError) return 'Tente publicar novamente para atualizar a versão que abre no celular.';
  if(publishSync.version>0){
    const moment=formatStatusMoment(publishSync.updatedAt);
    const reason=publishReasonText(publishSync.reason);
    return moment?`Atualizado em ${moment} · ${reason}`:`Versão ${publishSync.version} pronta para abrir no telefone.`;
  }
  return 'Publique quando quiser gerar o link mais novo do telefone.';
}
function applyPublishInfo(info){
  info=info||{};
  publishSync.version=Math.max(0,Number(info.version)||0);
  publishSync.updatedAt=String(info.updatedAt||'');
  publishSync.reason=String(info.reason||'');
  publishSync.links=Object.assign({preferred:'',local:'',public:''},info.links||{});
  publishSync.notifications=Object.assign({telegram:'idle',discord:'idle'},info.notifications||{});
  publishSync.lastError='';
  renderPublishStatus();
}
function renderPublishStatus(){
  if(el.saveStatus){
    el.saveStatus.textContent=publishStatusText();
    el.saveStatus.title=publishSync.lastError||publishSync.links.preferred||'';
  }
  if(el.saveStamp){
    el.saveStamp.textContent=publishStampText();
    el.saveStamp.title=publishSync.links.preferred||'';
  }
  if(el.saveChannels){
    el.saveChannels.textContent=publishChannelsText(publishSync.notifications);
    el.saveChannels.title=publishSync.links.preferred||'';
  }
  if(el.saveAllBtn){
    el.saveAllBtn.disabled=publishSync.busy;
    el.saveAllBtn.textContent=publishSync.busy?'Salvando...':'Salvar tudo';
  }
  if(el.openShareLinkBtn){
    const hasLink=Boolean(publishSync.links.preferred);
    el.openShareLinkBtn.disabled=!hasLink;
    el.openShareLinkBtn.style.opacity=hasLink?'1':'.55';
  }
}
function desktopBackupStamp(info){
  info=info||{};
  return String(info.finishedAt||info.lastRunAt||info.startedAt||'');
}
function desktopBackupTone(){
  if(codeBackupSync.launching||codeBackupSync.status==='running') return 'running';
  if(codeBackupSync.status==='ok') return 'ok';
  if(codeBackupSync.status==='error') return 'error';
  return 'idle';
}
function formatStatusMoment(value){
  if(!value) return '';
  try{
    return new Date(value).toLocaleString('pt-BR',{day:'2-digit',month:'2-digit',hour:'2-digit',minute:'2-digit'});
  }catch(err){
    return value;
  }
}
function desktopBackupStatusText(){
  if(!DESKTOP_BACKUP_SUPPORTED) return 'GitHub via desktop';
  if(codeBackupSync.launching) return 'GitHub iniciando';
  if(codeBackupSync.status==='running') return 'GitHub salvando';
  if(codeBackupSync.status==='ok') return 'GitHub salvo';
  if(codeBackupSync.status==='error') return 'GitHub falhou';
  return 'GitHub aguardando';
}
function desktopBackupDetailText(){
  if(!DESKTOP_BACKUP_SUPPORTED) return 'Use esse botão no Weedverso aberto pelo desktop Windows.';
  if(codeBackupSync.status==='ok'){
    const parts=[];
    if(codeBackupSync.branch) parts.push(`branch ${codeBackupSync.branch}`);
    if(codeBackupSync.commit) parts.push(`commit ${codeBackupSync.commit}`);
    if(codeBackupSync.finishedAt) parts.push(`às ${formatStatusMoment(codeBackupSync.finishedAt)}`);
    return parts.join(' | ')||'Código confirmado no GitHub.';
  }
  if(codeBackupSync.status==='error'){
    const parts=[];
    if(codeBackupSync.message) parts.push(codeBackupSync.message);
    if(codeBackupSync.lastError) parts.push(codeBackupSync.lastError);
    return parts.join(' | ')||'O desktop não conseguiu salvar o código no GitHub.';
  }
  if(codeBackupSync.status==='running'||codeBackupSync.launching){
    return 'O botão dispara o backup do código no seu PC e devolve o resultado aqui.';
  }
  return 'Esse botão salva o código atual do PC no repositório GitHub sem abrir terminal.';
}
function applyDesktopCodeBackupStatus(info){
  info=info||{};
  codeBackupSync.status=String(info.status||'idle');
  codeBackupSync.message=String(info.message||'');
  codeBackupSync.startedAt=String(info.startedAt||'');
  codeBackupSync.finishedAt=String(info.finishedAt||'');
  codeBackupSync.lastRunAt=String(info.lastRunAt||'');
  codeBackupSync.branch=String(info.branch||'');
  codeBackupSync.commit=String(info.commit||'');
  codeBackupSync.remote=String(info.remote||'');
  codeBackupSync.changedFiles=Math.max(0,Number(info.changedFiles)||0);
  codeBackupSync.lastError=String(info.lastError||'');
  codeBackupSync.lastSeenAt=desktopBackupStamp(info);
  if(codeBackupSync.status!=='running') codeBackupSync.launching=false;
  renderDesktopCodeBackupStatus();
}
function renderDesktopCodeBackupStatus(){
  if(GIST_SYNC.hasToken()){
    GIST_SYNC.updateStatus(GIST_SYNC.statusText || '☁️ Git Conectado', 'ok');
    return;
  }
  if(el.codeBackupStatus){
    el.codeBackupStatus.textContent='☁️ Conecte o Git para espelhar no PC';
    el.codeBackupStatus.dataset.tone='idle';
    el.codeBackupStatus.title='Clique em Conectar Git para vincular com o PC';
  }
  if(el.saveCodeBtn){
    el.saveCodeBtn.disabled=false;
    el.saveCodeBtn.style.opacity='1';
    el.saveCodeBtn.textContent='☁️ Conectar Git';
    el.saveCodeBtn.title='Vincular sincronização com o GitHub';
  }
}

function stopDesktopCodeBackupPolling(){
  if(codeBackupSync.poller){
    clearInterval(codeBackupSync.poller);
    codeBackupSync.poller=null;
  }
}
async function hydrateDesktopCodeBackupStatus(){
  try{
    const info=await requestApi('/api/desktop-code-backup-status');
    applyDesktopCodeBackupStatus(info);
    return info;
  }catch(err){
    codeBackupSync.launching=false;
    renderDesktopCodeBackupStatus();
    return null;
  }
}
function launchDesktopBackupProtocol(){
  const uri='weedverso://github-backup?source=cloud-ui';
  const link=document.createElement('a');
  link.href=uri;
  link.style.display='none';
  document.body.appendChild(link);
  link.click();
  setTimeout(function(){
    try{ link.remove(); }catch(err){}
  },500);
}
function startDesktopCodeBackupPolling(previousSeenAt){
  stopDesktopCodeBackupPolling();
  codeBackupSync.pollDeadline=Date.now()+35000;
  let observedNewRun=false;
  const tick=async function(){
    try{
      const info=await requestApi('/api/desktop-code-backup-status');
      const seenAt=desktopBackupStamp(info);
      if(seenAt && seenAt!==previousSeenAt) observedNewRun=true;
      applyDesktopCodeBackupStatus(info);
      if(observedNewRun && String(info.status||'')!=='running'){
        stopDesktopCodeBackupPolling();
        return;
      }
      if(!observedNewRun && Date.now()>codeBackupSync.pollDeadline){
        codeBackupSync.launching=false;
        codeBackupSync.status='error';
        codeBackupSync.message='O desktop não respondeu ao pedido de backup.';
        codeBackupSync.lastError='';
        renderDesktopCodeBackupStatus();
        stopDesktopCodeBackupPolling();
      }
    }catch(err){
      if(Date.now()>codeBackupSync.pollDeadline){
        codeBackupSync.launching=false;
        codeBackupSync.status='error';
        codeBackupSync.message='Não consegui confirmar o backup do código na interface.';
        codeBackupSync.lastError='';
        renderDesktopCodeBackupStatus();
        stopDesktopCodeBackupPolling();
      }
    }
  };
  tick();
  codeBackupSync.poller=setInterval(tick,2000);
}
function triggerDesktopCodeBackup(){
  if(!DESKTOP_BACKUP_SUPPORTED) return;
  const previousSeenAt=codeBackupSync.lastSeenAt||desktopBackupStamp(codeBackupSync);
  codeBackupSync.launching=true;
  codeBackupSync.message='Pedindo backup do código ao desktop...';
  codeBackupSync.lastError='';
  renderDesktopCodeBackupStatus();
  try{
    launchDesktopBackupProtocol();
  }catch(err){
    codeBackupSync.launching=false;
    codeBackupSync.status='error';
    codeBackupSync.message='Não consegui chamar o app do desktop.';
    codeBackupSync.lastError=String(err&&err.message||'');
    renderDesktopCodeBackupStatus();
    return;
  }
  startDesktopCodeBackupPolling(previousSeenAt);
}
async function hydrateShareInfo(){
  try{
    const info=await requestApi('/api/share-info');
    applyPublishInfo(info);
  }catch(err){
    publishSync.lastError='Link ainda não publicado';
    renderPublishStatus();
  }
}
async function publishCurrentState(reason, force){
  if(publishSync.busy) return null;
  publishSync.busy=true;
  publishSync.lastError='';
  renderPublishStatus();
  try{
    writeStoredState(JSON.stringify(st));
    const payload=snapshotState();
    const response=await requestApi('/api/publish',{method:'POST',body:JSON.stringify({state:JSON.parse(payload),reason:reason||'manual',force:Boolean(force)})});
    serverSync.available=true;
    serverSync.lastSnapshot=payload;
    if(response && response.publish) applyPublishInfo(response.publish);
    return response && response.publish ? response.publish : null;
  }catch(err){
    serverSync.available=false;
    publishSync.lastError='Falha ao publicar o link';
    renderPublishStatus();
    throw err;
  }finally{
    publishSync.busy=false;
    renderPublishStatus();
  }
}
function snapshotState(){
  return JSON.stringify(st);
}
function hasMeaningfulData(state){
  state=state||{};
  const balances=state.balances||{};
  const credit=state.credit||{};
  const credit2=state.credit2||{};
  return Boolean(
    txt(state.userName||'',24)||
    (Array.isArray(state.habits)&&state.habits.length)||
    (Array.isArray(state.tx)&&state.tx.length)||
    (Array.isArray(state.goals)&&state.goals.length)||
    (Array.isArray(state.debtors)&&state.debtors.length)||
    (Array.isArray(state.myDebts)&&state.myDebts.length)||
    Math.abs(Number((balances.conta||{}).amount)||0)>0||
    Math.abs(Number((balances.vale1||{}).amount)||0)>0||
    Math.abs(Number((balances.vale2||{}).amount)||0)>0||
    Math.abs(Number(credit.used)||0)>0||
    Math.abs(Number(credit.reserved)||0)>0||
    Math.abs(Number(credit2.used)||0)>0||
    Math.abs(Number(credit2.reserved)||0)>0
  );
}
async function hydrateFromServer(){
  try{
    const remote=await requestApi('/api/state');
    serverSync.available=true;
    if(remote && hasMeaningfulData(remote)){
      st=normalizeLoadedState(remote);
      rotateDay();
      writeStoredState(JSON.stringify(st));
      serverSync.lastSnapshot=snapshotState();
      renderAll();
    } else {
      serverSync.lastSnapshot=snapshotState();
      if(hasMeaningfulData(st)){
        await requestApi('/api/state',{method:'PUT',body:serverSync.lastSnapshot});
      }
    }
  }catch(err){
    serverSync.available=false;
    serverSync.lastSnapshot=snapshotState();
  }
}
function startServerPolling(){
  if(!API_BASE) return;
  if(serverSync.poller) clearInterval(serverSync.poller);
  const delay=document.visibilityState==='visible'?SERVER_POLL_ACTIVE_MS:SERVER_POLL_BACKGROUND_MS;
  serverSync.poller=setInterval(pullServerState,delay);
}
async function pullServerState(){
  if(!API_BASE || serverSync.pushing) return;
  try{
    const remote=await requestApi('/api/state');
    const next=JSON.stringify(remote||{});
    serverSync.available=true;
    if(next && next!==serverSync.lastSnapshot){
      st=normalizeLoadedState(remote);
      rotateDay();
      writeStoredState(JSON.stringify(st));
      serverSync.lastSnapshot=snapshotState();
      renderAll();
      hydrateShareInfo().catch(function(){});
    }
  }catch(err){
    serverSync.available=false;
  }
}
function scheduleServerPush(){
  if(!serverSync.initialized) return;
  if(serverSync.timer) clearTimeout(serverSync.timer);
  serverSync.timer=setTimeout(pushServerState,350);
}
async function pushServerState(options){
  serverSync.timer=null;
  if(!serverSync.initialized) return;
  if(serverSync.pushing) return;
  serverSync.pushing=true;
  try{
    const payload=snapshotState();
    await requestApi('/api/state',{method:'PUT',body:payload,keepalive:Boolean(options&&options.keepalive)});
    serverSync.available=true;
    serverSync.lastSnapshot=payload;
  }catch(err){
    serverSync.available=false;
  }finally{
    serverSync.pushing=false;
  }
}
function flushStateOnly(){
  if(!serverSync.initialized) return;
  const payload=snapshotState();
  if(serverSync.timer){
    clearTimeout(serverSync.timer);
    serverSync.timer=null;
  }
  try{
    if(navigator.sendBeacon){
      const blob=new Blob([payload],{type:'application/json'});
      const sent=navigator.sendBeacon(API_BASE+'/api/state-sync',blob);
      if(sent){
        serverSync.lastSnapshot=payload;
        return;
      }
    }
  }catch(err){}
  pushServerState({keepalive:true});
}
function flushServerState(reason){
  if(!serverSync.initialized) return;
  const payload=snapshotState();
  const syncPayload=JSON.stringify({state:JSON.parse(payload),reason:reason||'close',force:false});
  if(serverSync.timer){
    clearTimeout(serverSync.timer);
    serverSync.timer=null;
  }
  try{
    if(navigator.sendBeacon){
      const blob=new Blob([syncPayload],{type:'application/json'});
      const sent=navigator.sendBeacon(API_BASE+'/api/publish-sync',blob);
      if(sent){
        serverSync.lastSnapshot=payload;
        return;
      }
    }
  }catch(err){}
  publishCurrentState(reason||'close',false).catch(function(){});
}
function setVisible(node, visible){
  if(!node) return;
  if(visible) node.classList.remove('hidden');
  else node.classList.add('hidden');
}
function setActive(node, active){
  if(!node) return;
  if(active) node.classList.add('active');
  else node.classList.remove('active');
}

function readStoredState(){
  try{
    const primary = STORAGE.getItem(KEY);
    if(primary) return primary;
    const backup = STORAGE.getItem(KEY + '_backup');
    if(backup) return backup;
  }catch(err){}
  return null;
}
function writeStoredState(value){
  try{
    STORAGE.setItem(KEY, value);
    STORAGE.setItem(KEY + '_backup', value);
  }catch(err){}
}
function readPrivacyMode(){
  try{
    return STORAGE.getItem(PRIVACY_KEY)==='1';
  }catch(err){
    return false;
  }
}
function writePrivacyMode(value){
  try{
    STORAGE.setItem(PRIVACY_KEY,value?'1':'0');
  }catch(err){}
}
function clearStoredState(){
  try{
    STORAGE.removeItem(KEY);
  }catch(err){}
}
function renderPrivacyToggle(){
  if(!el.privacyToggleBtn) return;
  setActive(el.privacyToggleBtn, ui.privacy);
  el.privacyToggleBtn.textContent=ui.privacy?'🙈':'👁';
  el.privacyToggleBtn.title=ui.privacy?'Mostrar resultados':'Ocultar resultados';
  el.privacyToggleBtn.setAttribute('aria-pressed', ui.privacy?'true':'false');
  document.body.setAttribute('data-privacy', ui.privacy?'on':'off');
}
function togglePrivacyMode(){
  ui.privacy=!ui.privacy;
  writePrivacyMode(ui.privacy);
  renderAll();
}
async function logout(){
  if(confirm('Deseja realmente sair da sua conta Weedverso?')){
    try{
      localStorage.removeItem(AUTH_KEY);
      sessionStorage.removeItem(AUTH_KEY);
    }catch(err){}
    window.location.reload();
  }
}

function saveSecuritySnapshot(reason, dataToSave){
  try{
    if(!STORAGE) return null;
    const keyPrefix = KEY || 'rotina_prime_v2';
    const tag = reason || 'migration';
    // 1. Chave versionada de snapshot exata (ex: weedverso_andre_v1_snap_migration)
    const exactSnapKey = `${keyPrefix}_snap_${tag}`;
    const payload = typeof dataToSave === 'string' ? dataToSave : JSON.stringify(dataToSave || {});
    STORAGE.setItem(exactSnapKey, payload);

    // 2. Chave com timestamp para historico versionado
    const d = new Date();
    const stamp = `${d.getFullYear()}${String(d.getMonth()+1).padStart(2,'0')}${String(d.getDate()).padStart(2,'0')}_${String(d.getHours()).padStart(2,'0')}${String(d.getMinutes()).padStart(2,'0')}${String(d.getSeconds()).padStart(2,'0')}`;
    const histKey = `${keyPrefix}_snap_${tag}_${stamp}`;
    STORAGE.setItem(histKey, payload);

    // 3. Indice de snapshots no STORAGE
    const indexKey = `${keyPrefix}_snapshots_index`;
    let indexList = [];
    try {
      indexList = JSON.parse(STORAGE.getItem(indexKey) || '[]');
      if(!Array.isArray(indexList)) indexList = [];
    }catch(e){ indexList = []; }
    if(!indexList.includes(exactSnapKey)) indexList.push(exactSnapKey);
    if(!indexList.includes(histKey)) indexList.push(histKey);
    if(indexList.length > 30) indexList = indexList.slice(-30);
    STORAGE.setItem(indexKey, JSON.stringify(indexList));
    return exactSnapKey;
  }catch(err){
    console.warn('Falha ao gravar snapshot de seguranca:', err);
    return null;
  }
}

function restoreSecuritySnapshot(snapshotKey){
  try{
    if(!STORAGE) return false;
    const raw = STORAGE.getItem(snapshotKey || `${KEY}_snap_migration`);
    if(!raw) return false;
    const parsed = JSON.parse(raw);
    st = normalizeLoadedState(parsed);
    writeStoredState(JSON.stringify(st));
    renderAll();
    return true;
  }catch(e){
    console.warn('Falha ao restaurar snapshot:', e);
    return false;
  }
}

function load(){
  try{
    const raw=readStoredState();
    if(!raw) return normalizeLoadedState(DEF);
    const parsed=JSON.parse(raw);
    if(!hasMeaningfulData(parsed) && hasMeaningfulData(DEF)){
      return normalizeLoadedState(DEF);
    }
    const state = normalizeLoadedState(parsed);
    // Protecao de isolamento: impede vazamento de saldos da conta padrao para outros perfis
    // Higienizacao nao-destrutiva: sanitiza APENAS saldos (balances) e nome do cartao (credit.name),
    // NUNCA zera o array de transacoes (tx), dividas (debtors, myDebts), habitos (habits) ou metas (goals).
    const isLeakedAccount = !IS_DEFAULT_USER && state && (
      (state.credit && state.credit.name === 'AMEX') ||
      (state.balances && state.balances.conta && (state.balances.conta.amount === 5803.23 || state.balances.conta.amount === 377.08))
    );
    if(isLeakedAccount){
      // Historico de Snapshots de Seguranca: Salva snapshot versionado antes de qualquer sanitizacao
      saveSecuritySnapshot('migration', raw);

      // Sanitiza apenas saldos e nome do cartao para os valores configurados do usuario
      state.balances = JSON.parse(JSON.stringify(DEF.balances));
      if(!state.credit) state.credit = {};
      state.credit.name = DEF.credit.name;
      if(state.credit.used === 4758.75 || state.credit.used === 4293.37) state.credit.used = (DEF.credit && DEF.credit.used !== undefined) ? DEF.credit.used : 0;
      if(state.credit.reserved === 814.82) state.credit.reserved = (DEF.credit && DEF.credit.reserved !== undefined) ? DEF.credit.reserved : 0;

      // Preserva absolutamente todas as colecoes do usuario
      if(!Array.isArray(state.tx)) state.tx = [];
      if(!Array.isArray(state.debtors)) state.debtors = [];
      if(!Array.isArray(state.myDebts)) state.myDebts = [];
      if(!Array.isArray(state.habits)) state.habits = Array.isArray(DEF.habits) ? DEF.habits : [];
      if(!Array.isArray(state.goals)) state.goals = [];

      writeStoredState(JSON.stringify(state));
      return state;
    }

    // Exclusividade do usuário João:
    // Salva snapshot de segurança das informações atuais, restaura se o storage caiu no fallback antigo (5803.23/0 dívidas) ou no estado revertido (377.08 / 4293.37) e limpa box de reserva residual se existir
    if(IS_DEFAULT_USER && state){
      try {
        if (STORAGE && !STORAGE.getItem('rotina_prime_v2_sync_fix_v52')) {
          STORAGE.setItem('rotina_prime_v2_sync_fix_v50', '1');
          const isCorruptedRevert = (
            (state.balances && state.balances.conta && Number(state.balances.conta.amount) === 377.08) ||
            (state.credit && Number(state.credit.used) === 4293.37)
          );
          if (isCorruptedRevert) {
            saveSecuritySnapshot('before_v50_clean_restore', raw || state);
            const cleanRecovered = normalizeLoadedState(DEF);
            cleanRecovered.lastUpdatedAt = '2026-11-27T20:45:00.000Z';
            writeStoredState(JSON.stringify(cleanRecovered));
            return cleanRecovered;
          }
        }
      } catch(eMig) {}

      const isStaleFallback = (
        (!Array.isArray(state.myDebts) || state.myDebts.length === 0) &&
        (!Array.isArray(state.debtors) || state.debtors.length === 0) &&
        state.balances && state.balances.conta && state.balances.conta.amount === 5803.23
      );
      if(isStaleFallback){
        const recovered = normalizeLoadedState(DEF);
        writeStoredState(JSON.stringify(recovered));
        return recovered;
      }
      if(hasMeaningfulData(state)){
        saveSecuritySnapshot('joao_backup', raw || state);
      }
      if(state.balances && state.balances.reserva){
        const resAmount = Number(state.balances.reserva.amount) || 0;
        if(resAmount > 0 && state.balances.conta){
          state.balances.conta.amount = roundMoneyValue((Number(state.balances.conta.amount) || 0) + resAmount);
        }
        delete state.balances.reserva;
        writeStoredState(JSON.stringify(state));
      }
    }

    return state;
  }catch(err){return normalizeLoadedState(DEF);}
}
function save(immediate){
  if(st) st.lastUpdatedAt = new Date().toISOString();
  writeStoredState(JSON.stringify(st));
  if(typeof GIST_SYNC!=='undefined'){
    GIST_SYNC.markLocalEdit();
    GIST_SYNC.schedulePush(immediate ? 250 : 900);
  }
  if(immediate) pushServerState({keepalive:true});
  else scheduleServerPush();
}
function money(v){return ui.privacy?'R$ ••••':new Intl.NumberFormat('pt-BR',{style:'currency',currency:'BRL'}).format(v||0);} 
function shortDate(i){return new Date(i).toLocaleString('pt-BR',{day:'2-digit',month:'2-digit',hour:'2-digit',minute:'2-digit'});} 
function fullDate(i){return new Date(i).toLocaleDateString('pt-BR',{weekday:'long',day:'2-digit',month:'2-digit',year:'numeric'});}
function dateBr(v){if(!v)return '--';const d=/^\d{4}-\d{2}-\d{2}$/.test(v)?parse(v):new Date(v);return d.toLocaleDateString('pt-BR',{day:'2-digit',month:'2-digit',year:'numeric'});}
function monthKeyFromValue(v,fallback){
  const raw=v||fallback||'';
  if(!raw) return '';
  let d;
  if(/^\d{4}-\d{2}-\d{2}$/.test(raw)) d=parse(raw);
  else d=new Date(raw);
  if(!(d instanceof Date)||Number.isNaN(d.getTime())) return '';
  return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}`;
}
function monthLabelFromKey(key){
  if(!/^\d{4}-\d{2}$/.test(key||'')) return 'Sem mês';
  const [year,month]=key.split('-').map(Number);
  if(!year||!month||month<1||month>12) return 'Sem mês';
  const labels=(typeof MONTH_SHORT_LABELS!=='undefined'&&Array.isArray(MONTH_SHORT_LABELS))?MONTH_SHORT_LABELS:['Jan','Fev','Mar','Abr','Mai','Jun','Jul','Ago','Set','Out','Nov','Dez'];
  return `${labels[month-1]}/${year}`;
}
function currentMonthKey(){
  const d=new Date();
  return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}`;
}
function creditExpenseMonthKey(){
  const months=creditChartMonths();
  const current=currentMonthKey();
  const chosen=String(ui.creditChartMonth||'').trim();
  if(chosen&&months.includes(chosen)) return chosen;
  if(months.includes(current)) return current;
  ui.creditChartMonth=months[0]||current;
  return ui.creditChartMonth;
}
function monthLabel(v,fallback){
  return monthLabelFromKey(monthKeyFromValue(v,fallback));
}
function monthInfoLabel(v,fallback){
  const label=monthLabel(v,fallback);
  return label==='Sem mês'?'Mês não definido':`Mês ${label}`;
}
function lastDaysStart(days){const d=new Date();d.setHours(0,0,0,0);d.setDate(d.getDate()-(days-1));return d;}
function startOfWeek(date){const d=new Date(date);const day=(d.getDay()+6)%7;d.setHours(0,0,0,0);d.setDate(d.getDate()-day);return d;}
function today(){const d=new Date();return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;}
function dateKey(i){const d=new Date(i);return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;}
function days(a,b){const A=parse(a),B=parse(b);return Math.round((B-A)/86400000);} function parse(k){const [y,m,d]=k.split('-').map(Number);return new Date(y,m-1,d);} 
function advancePayDateByMonths(dateStr, monthsToAdd, anchorDayOverride){
  if(!dateStr || !/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) return dateStr || '';
  const delta = parseInt(monthsToAdd, 10) || 0;
  if(delta === 0) return dateStr;
  const parts = dateStr.split('-').map(Number);
  const y = parts[0], m = parts[1], d = anchorDayOverride || parts[2];
  const targetMonthIndex = (m - 1) + delta;
  const newYear = y + Math.floor(targetMonthIndex / 12);
  const newMonth = ((targetMonthIndex % 12) + 12) % 12 + 1;
  const maxDaysInTargetMonth = new Date(newYear, newMonth, 0).getDate();
  const newDay = Math.min(d, maxDaysInTargetMonth);
  return `${newYear}-${String(newMonth).padStart(2,'0')}-${String(newDay).padStart(2,'0')}`;
}
function id(){return Math.random().toString(36).slice(2,10)+Date.now().toString(36).slice(-5);} 
function defLabel(k){return k==='vale1'?'VA Mercado':k==='vale2'?'VA Refeição':'Saldo em Conta';}
function txt(v,m){return String(v||'').replace(/\s+/g,' ').trim().slice(0,m);} 
function esc(v){return String(v||'').replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/'/g,'&#39;').replace(/</g,'&lt;').replace(/>/g,'&gt;');}
function safe(v){return esc(v);}
function initial(n){return (n||'U').trim().charAt(0).toUpperCase();}
window.showPage=showPage;
window.saveSecuritySnapshot=saveSecuritySnapshot;
window.restoreSecuritySnapshot=restoreSecuritySnapshot;
window.mergeStates=mergeStates;
window.GIST_SYNC=GIST_SYNC;
window.renderCredit=renderCredit;
window.creditMove=creditMove;
window.creditReserveMove=creditReserveMove;
window.getActiveCreditObj=getActiveCreditObj;
window.advancePayDateByMonths=advancePayDateByMonths;
window.renderAll=renderAll;
window.renderFinance=renderFinance;
window.addEventListener('hashchange',function(){
  syncPageFromHash();
  renderPage();
});
window.addEventListener('visibilitychange',function(){
  if(API_BASE && document.visibilityState==='hidden') flushStateOnly();
  if(API_BASE) startServerPolling();
  if(document.visibilityState==='visible'){
    if(API_BASE) pullServerState();
    if(typeof GIST_SYNC!=='undefined' && GIST_SYNC.hasToken()) GIST_SYNC.pull(true);
  }
});
window.addEventListener('pagehide',function(){ if(API_BASE) flushServerState('close'); });
window.addEventListener('beforeunload',function(){ if(API_BASE) flushServerState('close'); });
window.addEventListener('focus',function(){ if(API_BASE) pullServerState(); });
window.addEventListener('online',function(){
  if(typeof GIST_SYNC!=='undefined' && GIST_SYNC.hasToken()){
    GIST_SYNC.updateStatus('🌐 Reconectado! Sincronizando...','running');
    GIST_SYNC.push();
    GIST_SYNC.pull(true);
  }
});
window.addEventListener('offline',function(){
  if(typeof GIST_SYNC!=='undefined'){
    GIST_SYNC.updateStatus('📴 Modo Offline (dados salvos no aparelho)','idle');
  }
});

checkAuthAndStart();
if('serviceWorker' in navigator){
  var swRefreshing=false;
  navigator.serviceWorker.addEventListener('controllerchange',function(){
    if(!swRefreshing && sessionStorage.getItem('sw_ctrl_reload')!=='v53'){
      swRefreshing=true;
      sessionStorage.setItem('sw_ctrl_reload','v53');
      window.location.replace(window.location.origin + window.location.pathname + '?t=' + Date.now());
    }
  });
  window.addEventListener('load',function(){
    navigator.serviceWorker.register(SW_PATH, { updateViaCache: 'none' }).then(function(reg){
      reg.update();
      if(reg.waiting){
        reg.waiting.postMessage({type:'SKIP_WAITING'});
      }
    }).catch(function(){});
  });
  document.addEventListener('visibilitychange',function(){
    if(document.visibilityState==='visible'){
      navigator.serviceWorker.getRegistration().then(function(reg){
        if(reg) reg.update();
      }).catch(function(){});
    }
  });
}


})();
