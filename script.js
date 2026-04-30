const STORAGE_KEY = "livro_caixa_empresa_01";
const MEMORY_KEY = "livro_caixa_categoria_memoria";
const MEMORY_VERSION = 3;
const MEMORY_MATCH_THRESHOLD = 0.55;

const STOP_WORDS = new Set([
  "A", "AN", "AND", "AS", "AT", "COM", "DA", "DAS", "DE", "DO", "DOS", "E",
  "EM", "FOR", "IN", "NA", "NO", "OF", "PARA", "POR", "THE", "TO",
]);

const MONTH_SHORT_LABELS = ["JAN", "FEV", "MAR", "ABR", "MAI", "JUN", "JUL", "AGO", "SET", "OUT", "NOV", "DEZ"];
const MONTH_FULL_LABELS = ["Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho", "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro"];

const categoryMap = {
  Entrada: {
    "Trabalho": [
      "Trabalho de meio período",
      "Trabalho de período integral",
      "Freelance",
      "Gorjetas",
      "Bônus",
    ],
    "Educação & Bolsas": [
      "Bolsa parcial",
      "Bolsa integral",
      "Auxílio mensal",
      "Reembolso acadêmico",
      "Incentivos",
    ],
    "Apoio Familiar": [
      "Mesada",
      "Transferência mensal",
      "Ajuda emergencial",
      "Pagamento de despesas",
      "Envio ocasional",
    ],
    "Recursos Próprios": [
      "Poupança",
      "Investimentos",
      "Reserva mensal",
      "Dinheiro inicial",
      "Venda de ativos",
    ],
    "Reembolsos & Créditos": [
      "Cashback",
      "Estornos",
      "Reembolsos",
      "Créditos bancários",
      "Benefícios",
    ],
    "Vendas & Extras": [
      "Venda de itens",
      "Revenda",
      "Serviços ocasionais",
      "Trabalhos informais",
      "Itens usados",
    ],
    "Outros": [
      "Presentes",
      "Doações",
      "Ganhos inesperados",
      "Ajustes financeiros",
      "Extras",
    ],
  },
  "Saída": {
    "Pré-viagem": [
      "Passaporte e visto",
      "Passagem aérea",
      "Seguro",
      "Preparação",
      "Taxas iniciais",
    ],
    "Moradia": [
      "Aluguel / acomodação",
      "Contas",
      "Internet",
      "Caução",
      "Manutenção",
    ],
    "Alimentação": [
      "Supermercado",
      "Restaurantes",
      "Fast food",
      "Delivery",
      "Café/snacks",
    ],
    "Transporte": [
      "Transporte público",
      "Passe mensal",
      "Apps (ex: Uber)",
      "Bicicleta",
      "Viagens locais",
    ],
    "Estudos": [
      "Pagamento do curso",
      "Material didático",
      "Livros",
      "Taxas acadêmicas",
      "Provas (ex: IELTS, TOEFL)",
    ],
    "Comunicação & Serviços": [
      "Celular",
      "Internet",
      "Apps pagos",
      "Taxas bancárias",
      "Assinaturas",
    ],
    "Estilo de vida & Pessoal": [
      "Lazer",
      "Viagens",
      "Roupas",
      "Higiene",
      "Saúde / imprevistos",
    ],
  },
};

const classificationRules = [
  createClassificationRule("Entrada", "Trabalho", "Trabalho de meio período", ["PART-TIME", "PART TIME", "MEIO PERIODO", "MEIO PERÍODO", "ARUBAITO", "BAITO"]),
  createClassificationRule("Entrada", "Trabalho", "Trabalho de período integral", ["SALARY", "PAYROLL", "FULL-TIME", "FULL TIME", "WAGE", "SALARIO", "SALÁRIO", "給料"]),
  createClassificationRule("Entrada", "Trabalho", "Freelance", ["FREELANCE", "CONTRACT WORK", "FREELA"]),
  createClassificationRule("Entrada", "Trabalho", "Gorjetas", ["TIP", "TIPS", "GORJETA", "GORJETAS"]),
  createClassificationRule("Entrada", "Trabalho", "Bônus", ["BONUS", "BONIFICACAO", "BONIFICAÇÃO", "COMMISSION", "COMISSAO", "COMISSÃO", "OVERTIME", "HORAS EXTRAS"]),

  createClassificationRule("Entrada", "Educação & Bolsas", "Bolsa parcial", ["PARTIAL SCHOLARSHIP", "BOLSA PARCIAL"]),
  createClassificationRule("Entrada", "Educação & Bolsas", "Bolsa integral", ["FULL SCHOLARSHIP", "BOLSA INTEGRAL"]),
  createClassificationRule("Entrada", "Educação & Bolsas", "Auxílio mensal", ["MONTHLY ALLOWANCE", "AUXILIO MENSAL", "AUXÍLIO MENSAL", "STIPEND"]),
  createClassificationRule("Entrada", "Educação & Bolsas", "Reembolso acadêmico", ["ACADEMIC REFUND", "TUITION REFUND", "REEMBOLSO ACADEMICO", "REEMBOLSO ACADÊMICO"]),
  createClassificationRule("Entrada", "Educação & Bolsas", "Incentivos", ["GRANT", "INCENTIVE", "INCENTIVO", "MERIT"]),

  createClassificationRule("Entrada", "Apoio Familiar", "Mesada", ["ALLOWANCE", "MESADA"]),
  createClassificationRule("Entrada", "Apoio Familiar", "Transferência mensal", ["FAMILY TRANSFER", "MONTHLY FAMILY", "TRANSFERENCIA MENSAL", "TRANSFERÊNCIA MENSAL", "PARENTS"]),
  createClassificationRule("Entrada", "Apoio Familiar", "Ajuda emergencial", ["EMERGENCY HELP", "AJUDA EMERGENCIAL"]),
  createClassificationRule("Entrada", "Apoio Familiar", "Pagamento de despesas", ["PAID EXPENSE", "PAGAMENTO DE DESPESAS", "FAMILY PAID"]),
  createClassificationRule("Entrada", "Apoio Familiar", "Envio ocasional", ["OCCASIONAL TRANSFER", "ENVIO OCASIONAL"]),

  createClassificationRule("Entrada", "Recursos Próprios", "Poupança", ["SAVINGS", "POUPANCA", "POUPANÇA"]),
  createClassificationRule("Entrada", "Recursos Próprios", "Investimentos", ["INVESTMENT", "INVESTMENTS", "RENDIMENTO", "YIELD", "RETURN", "JUROS RECEBIDOS"]),
  createClassificationRule("Entrada", "Recursos Próprios", "Reserva mensal", ["MONTHLY RESERVE", "RESERVA MENSAL"]),
  createClassificationRule("Entrada", "Recursos Próprios", "Dinheiro inicial", ["INITIAL FUND", "INITIAL MONEY", "DINHEIRO INICIAL", "APORTE INICIAL"]),
  createClassificationRule("Entrada", "Recursos Próprios", "Venda de ativos", ["SOLD ASSET", "VENDA DE ATIVO", "SELL ASSET"]),

  createClassificationRule("Entrada", "Reembolsos & Créditos", "Cashback", ["CASHBACK"]),
  createClassificationRule("Entrada", "Reembolsos & Créditos", "Estornos", ["REVERSAL", "ESTORNO", "ESTORNO DE TARIFA", "ESTORNO DE COMPRA"]),
  createClassificationRule("Entrada", "Reembolsos & Créditos", "Reembolsos", ["REFUND", "REEMBOLSO", "REEMBOLSO BANCARIO", "REEMBOLSO BANCÁRIO"]),
  createClassificationRule("Entrada", "Reembolsos & Créditos", "Créditos bancários", ["BANK CREDIT", "CREDITO BANCARIO", "CRÉDITO BANCÁRIO", "ACCOUNT CREDIT"]),
  createClassificationRule("Entrada", "Reembolsos & Créditos", "Benefícios", ["BENEFIT", "BENEFICIO", "BENEFÍCIO", "PERK"]),

  createClassificationRule("Entrada", "Vendas & Extras", "Venda de itens", ["SELL ITEM", "SALE ITEM", "VENDA DE ITEM", "VENDA DE ITENS"]),
  createClassificationRule("Entrada", "Vendas & Extras", "Revenda", ["RESELL", "RESALE", "REVENDA"]),
  createClassificationRule("Entrada", "Vendas & Extras", "Serviços ocasionais", ["ONE-TIME SERVICE", "SERVICO OCASIONAL", "SERVIÇO OCASIONAL"]),
  createClassificationRule("Entrada", "Vendas & Extras", "Trabalhos informais", ["ODD JOB", "INFORMAL WORK", "BICO", "TRABALHO INFORMAL"]),
  createClassificationRule("Entrada", "Vendas & Extras", "Itens usados", ["USED ITEM", "SECOND HAND", "ITEM USADO"]),

  createClassificationRule("Entrada", "Outros", "Presentes", ["GIFT", "PRESENT", "PRESENTE"]),
  createClassificationRule("Entrada", "Outros", "Doações", ["DONATION", "DONATE", "DOACAO", "DOAÇÃO"]),
  createClassificationRule("Entrada", "Outros", "Ganhos inesperados", ["WINDFALL", "UNEXPECTED GAIN", "GANHO INESPERADO"]),
  createClassificationRule("Entrada", "Outros", "Ajustes financeiros", ["FINANCIAL ADJUSTMENT", "AJUSTE FINANCEIRO", "FX GAIN", "AJUSTE CAMBIO", "AJUSTE CÂMBIO"]),
  createClassificationRule("Entrada", "Outros", "Extras", ["EXTRA INCOME", "EXTRA", "MISC INCOME"]),

  createClassificationRule("Saída", "Pré-viagem", "Passaporte e visto", ["PASSPORT", "PASSAPORTE", "VISA", "VISTO", "CONSULATE", "CONSULAR", "APOSTILLE", "TRADUCAO", "TRADUÇÃO", "TRANSLATION", "TAXA CONSULAR", "DOCUMENT"]),
  createClassificationRule("Saída", "Pré-viagem", "Passagem aérea", ["FLIGHT", "AIRFARE", "AIR TICKET", "PLANE TICKET", "PASSAGEM AEREA", "PASSAGEM AÉREA", "BAGGAGE", "BAGAGEM", "AIRPORT TRANSFER", "TRANSFER AEROPORTO"]),
  createClassificationRule("Saída", "Pré-viagem", "Seguro", ["INSURANCE", "SEGURO", "HEALTH INSURANCE", "TRAVEL INSURANCE", "保険"]),
  createClassificationRule("Saída", "Pré-viagem", "Preparação", ["SUITCASE", "LUGGAGE", "MALA", "BACKPACK", "WINTER COAT", "THERMAL", "ROUPA DE FRIO", "CASACO", "MOEDA ESTRANGEIRA"]),
  createClassificationRule("Saída", "Pré-viagem", "Taxas iniciais", ["IOF", "EXCHANGE FEE", "INITIAL FEE", "ADMIN FEE", "TAXA INICIAL"]),

  createClassificationRule("Saída", "Moradia", "Aluguel / acomodação", ["RENT", "RENTAL", "ALUGUEL", "LEASE", "HOUSE RENT", "ROOM RENT", "SHARE HOUSE", "DORM", "HOMESTAY", "家賃", "ACCOMMODATION"]),
  createClassificationRule("Saída", "Moradia", "Contas", ["ENERGY", "ELECTRICITY", "LIGHT BILL", "AGUA", "ÁGUA", "WATER BILL", "GAS BILL", "GÁS", "GAS", "CONDOMINIO", "CONDOMÍNIO", "HOA", "UTILITY", "UTILITIES", "CLEANING SUPPLIES", "DETERGENT", "LIMPEZA"]),
  createClassificationRule("Saída", "Moradia", "Internet", ["INTERNET", "WIFI", "BROADBAND", "HOME INTERNET"]),
  createClassificationRule("Saída", "Moradia", "Caução", ["DEPOSIT", "CAUTION", "CAUCAO", "CAUÇÃO", "KEY MONEY", "REIKIN"]),
  createClassificationRule("Saída", "Moradia", "Manutenção", ["MAINTENANCE", "MANUTENCAO", "MANUTENÇÃO", "REPAIR", "FURNITURE", "MOVEIS", "MÓVEIS", "IKEA", "BED", "CHAIR", "DESK", "TABLE", "SOFA"]),

  createClassificationRule("Saída", "Alimentação", "Supermercado", ["SUPERMARKET", "GROCERY", "GROCERIES", "MERCADO", "SUPERMERCADO", "AEON", "スーパー"]),
  createClassificationRule("Saída", "Alimentação", "Restaurantes", ["RESTAURANT", "RESTAURANTE", "DINNER", "LUNCH", "IZAKAYA", "RAMEN"]),
  createClassificationRule("Saída", "Alimentação", "Fast food", ["FAST FOOD", "BURGER", "HAMBURGER", "HAMBURGUER", "HAMBÚRGUER", "PIZZA", "MCDONALD", "KFC"]),
  createClassificationRule("Saída", "Alimentação", "Delivery", ["DELIVERY", "UBER EATS", "IFOOD"]),
  createClassificationRule("Saída", "Alimentação", "Café/snacks", ["CAFE", "CAFÉ", "COFFEE", "STARBUCKS", "SNACK", "LANCHE", "KONBINI", "CONVENIENCE", "7-ELEVEN", "LAWSON", "FAMILYMART"]),

  createClassificationRule("Saída", "Transporte", "Transporte público", ["PUBLIC TRANSPORT", "TRANSIT", "SUBWAY", "METRO", "TRAIN", "BUS", "ONIBUS", "ÔNIBUS", "SUICA", "PASMO", "JR", "SHINKANSEN", "駅", "電車", "バス"]),
  createClassificationRule("Saída", "Transporte", "Passe mensal", ["MONTHLY PASS", "COMMUTER PASS", "PASSE MENSAL"]),
  createClassificationRule("Saída", "Transporte", "Apps (ex: Uber)", ["UBER", "TAXI", "CAB", "LYFT", "GRAB", "99"]),
  createClassificationRule("Saída", "Transporte", "Bicicleta", ["BICYCLE", "BIKE", "BICICLETA"]),
  createClassificationRule("Saída", "Transporte", "Viagens locais", ["INTERCITY", "BUS TICKET", "TRAIN TICKET", "LOCAL TRAVEL", "VIAGEM LOCAL", "VIAGENS LOCAIS"]),

  createClassificationRule("Saída", "Estudos", "Pagamento do curso", ["TUITION", "COURSE FEE", "MENSALIDADE", "PAGAMENTO DO CURSO"]),
  createClassificationRule("Saída", "Estudos", "Material didático", ["MATERIAL DIDATICO", "MATERIAL DIDÁTICO", "SCHOOL SUPPLY", "STATIONERY", "NOTEBOOK", "MATERIAL ESCOLAR"]),
  createClassificationRule("Saída", "Estudos", "Livros", ["BOOK", "BOOKS", "LIVRO", "LIVROS", "教材"]),
  createClassificationRule("Saída", "Estudos", "Taxas acadêmicas", ["ACADEMIC FEE", "TAXA ACADEMICA", "TAXA ACADÊMICA", "MATRICULA", "MATRÍCULA"]),
  createClassificationRule("Saída", "Estudos", "Provas (ex: IELTS, TOEFL)", ["IELTS", "TOEFL", "EXAM FEE", "TEST FEE", "PROVA"]),

  createClassificationRule("Saída", "Comunicação & Serviços", "Celular", ["PHONE BILL", "MOBILE PLAN", "SIM CARD", "CELULAR", "CELL PHONE", "CHIP", "DATA PLAN"]),
  createClassificationRule("Saída", "Comunicação & Serviços", "Internet", ["POCKET WIFI", "MOBILE INTERNET", "HOTSPOT", "INTERNET MOVEL", "INTERNET MÓVEL"]),
  createClassificationRule("Saída", "Comunicação & Serviços", "Apps pagos", ["APP SUBSCRIPTION", "APP STORE", "GOOGLE PLAY", "APPLE SERVICES", "APPS PAGOS", "VPN"]),
  createClassificationRule("Saída", "Comunicação & Serviços", "Taxas bancárias", ["BANK FEE", "SERVICE CHARGE", "MONTHLY FEE", "TARIFA BANCARIA", "TARIFA BANCÁRIA", "ATM FEE", "WITHDRAWAL FEE", "IOF", "SPREAD", "EXCHANGE FEE", "WIRE FEE"]),
  createClassificationRule("Saída", "Comunicação & Serviços", "Assinaturas", ["NETFLIX", "SPOTIFY", "MICROSOFT 365", "GOOGLE ONE", "ICLOUD", "ADOBE", "SUBSCRIPTION", "ASSINATURA"]),

  createClassificationRule("Saída", "Estilo de vida & Pessoal", "Lazer", ["LEISURE", "LAZER", "PARTY", "BALADA", "BAR", "PUB", "CINEMA", "EVENT", "EVENTO", "CONCERT", "SHOW", "MUSEUM", "PASSEIO", "TOURIST"]),
  createClassificationRule("Saída", "Estilo de vida & Pessoal", "Viagens", ["TRIP", "TRAVEL", "TOUR", "VIAGEM", "HOTEL", "AIRBNB"]),
  createClassificationRule("Saída", "Estilo de vida & Pessoal", "Roupas", ["CLOTHES", "CLOTHING", "UNIQLO", "ZARA", "H&M", "JACKET", "SHIRT", "PANTS", "SAPATO", "SHOES", "SNEAKERS", "BOOTS", "ROUPA"]),
  createClassificationRule("Saída", "Estilo de vida & Pessoal", "Higiene", ["HYGIENE", "HIGIENE", "SOAP", "SHAMPOO", "TOOTHPASTE", "COSMETIC", "MAKEUP", "SKINCARE", "SABONETE", "ESCOVA", "PERFUME"]),
  createClassificationRule("Saída", "Estilo de vida & Pessoal", "Saúde / imprevistos", ["PHARMACY", "DRUGSTORE", "MEDICINE", "FARMACIA", "FARMÁCIA", "REMEDIO", "REMÉDIO", "DOCTOR", "CONSULTA", "HOSPITAL", "DENTIST", "DENTAL", "EXAM", "CLINIC", "EMERGENCY", "IMPREVISTO", "MULTA", "FINE", "LOST ITEM", "PERDA", "ROUBO", "MOVE OUT", "MUDANÇA", "MUDANCA"]),
];

const initialEntriesLoaded = loadEntries();
const initialMonthContext = getInitialMonthContext(initialEntriesLoaded);

const state = {
  entries: initialEntriesLoaded,
  memory: loadClassificationMemory(initialEntriesLoaded),
  selectedMonthIndex: initialMonthContext.monthIndex,
  selectedYear: initialMonthContext.year,
};

const elements = {
  form: document.getElementById("entry-form"),
  flow: document.getElementById("flow"),
  date: document.getElementById("date"),
  history: document.getElementById("history"),
  category: document.getElementById("category"),
  subcategory: document.getElementById("subcategory"),
  value: document.getElementById("value"),
  feedback: document.getElementById("form-feedback"),
  entriesBody: document.getElementById("entries-body"),
  formPanel: document.getElementById("mobile-form-sheet"),
  balanceTotal: document.getElementById("balance-total"),
  incomeTotal: document.getElementById("income-total"),
  expenseTotal: document.getElementById("expense-total"),
  monthCardLabel: document.getElementById("month-card-label"),
  heroYearLabel: document.getElementById("hero-year-label"),
  ledgerMonthLabel: document.getElementById("ledger-month-label"),
  monthFilter: document.getElementById("month-filter"),
  monthButtons: [...document.querySelectorAll("[data-month-button]")],
  heroYearPicker: document.getElementById("hero-year-picker"),
  heroYearToggle: document.getElementById("hero-year-toggle"),
  heroYearDropdown: document.getElementById("hero-year-dropdown"),
  heroMonthPicker: document.getElementById("hero-month-picker"),
  heroMonthToggle: document.getElementById("hero-month-toggle"),
  heroMonthToggleLabel: document.getElementById("hero-month-toggle-label"),
  heroMonthDropdown: document.getElementById("hero-month-dropdown"),
  prevYearButton: document.getElementById("prev-year-button"),
  nextYearButton: document.getElementById("next-year-button"),
  mobileFormToggle: document.getElementById("mobile-form-toggle"),
  mobileFormMenu: document.getElementById("mobile-form-menu"),
  mobileOpenFormAction: document.getElementById("mobile-open-form-action"),
  mobileFormBackdrop: document.getElementById("mobile-form-backdrop"),
  mobileFormClose: document.getElementById("mobile-form-close"),
};

setup();

function setup() {
  elements.flow.value = "Saída";
  populateCategories();
  renderYearOptions();
  setDefaultDate(getSelectedContextDate());
  bindEvents();
  render();
}

function bindEvents() {
  elements.flow.addEventListener("change", handleFlowChange);
  elements.category.addEventListener("change", updateSubcategories);
  elements.form.addEventListener("submit", handleSubmit);
  elements.entriesBody.addEventListener("click", handleDelete);
  elements.history.addEventListener("input", handleHistoryInput);
  for (const button of elements.monthButtons) {
    button.addEventListener("click", handleMonthSelect);
  }
  elements.heroYearToggle.addEventListener("click", toggleYearDropdown);
  elements.heroMonthToggle.addEventListener("click", toggleMonthDropdown);
  elements.prevYearButton.addEventListener("click", () => changeSelectedYear(-1));
  elements.nextYearButton.addEventListener("click", () => changeSelectedYear(1));
  elements.mobileFormToggle.addEventListener("click", toggleMobileMenu);
  elements.mobileOpenFormAction.addEventListener("click", openMobileFormFromMenu);
  elements.mobileFormBackdrop.addEventListener("click", closeMobileForm);
  elements.mobileFormClose.addEventListener("click", closeMobileForm);
  document.addEventListener("click", handleDocumentClick);
  window.addEventListener("resize", handleViewportResize);
}

function populateCategories() {
  const currentMap = getCategoryMapByFlow();
  const categories = Object.keys(currentMap);

  elements.category.innerHTML = categories
    .map((category) => `<option value="${escapeHtml(category)}">${escapeHtml(category)}</option>`)
    .join("");

  updateSubcategories();
}

function updateSubcategories() {
  const selectedCategory = elements.category.value;
  const currentMap = getCategoryMapByFlow();
  const subcategories = currentMap[selectedCategory] || [];

  elements.subcategory.innerHTML = subcategories
    .map((subcategory) => `<option value="${escapeHtml(subcategory)}">${escapeHtml(subcategory)}</option>`)
    .join("");
}

function setDefaultDate(baseDate = new Date()) {
  elements.date.value = toIsoDate(baseDate);
}

function handleSubmit(event) {
  event.preventDefault();

  const rawValue = Number(elements.value.value);
  if (!elements.date.value || !elements.history.value.trim() || Number.isNaN(rawValue) || rawValue <= 0) {
    showFeedback("Preencha todos os campos corretamente antes de adicionar o lançamento.", "error");
    return;
  }

  const newEntry = {
    id: createId(),
    flow: elements.flow.value,
    date: elements.date.value,
    history: elements.history.value.trim().toUpperCase(),
    category: elements.category.value,
    subcategory: elements.subcategory.value,
    value: rawValue,
  };

  state.entries.push(newEntry);
  state.selectedYear = getYearFromDate(newEntry.date);
  state.selectedMonthIndex = getMonthIndexFromDate(newEntry.date);
  rememberClassification(newEntry);
  persistEntries();
  render();

  elements.form.reset();
  elements.flow.value = "Saída";
  setDefaultDate(getSelectedContextDate());
  populateCategories();
  closeMobileForm();
  showFeedback("Lançamento adicionado com sucesso.", "success");
}

function handleDelete(event) {
  const button = event.target.closest("[data-delete-id]");
  if (!button) return;

  const { deleteId } = button.dataset;
  state.entries = state.entries.filter((entry) => entry.id !== deleteId);
  persistEntries();
  rebuildClassificationMemory();
  render();
  showFeedback("Lançamento excluído com sucesso.", "success");
}

function handleFlowChange() {
  populateCategories();
  applyLearnedClassification();
}

function handleHistoryInput(event) {
  event.target.value = event.target.value.toUpperCase();
  applyLearnedClassification();
}

function handleMonthSelect(event) {
  const button = event.currentTarget;
  const monthIndex = Number(button.dataset.monthButton);
  if (Number.isNaN(monthIndex)) return;

  state.selectedMonthIndex = monthIndex;
  setActiveMonthButton(button);
  closeMonthDropdown();
  setDefaultDate(getSelectedContextDate());
  render();
}

function changeSelectedYear(offset) {
  state.selectedYear += offset;
  renderYearOptions();
  closeYearDropdown();
  closeMonthDropdown();
  setDefaultDate(getSelectedContextDate());
  render();
}

function handleYearSelect(event) {
  const button = event.currentTarget;
  const year = Number(button.dataset.yearButton);
  if (Number.isNaN(year)) return;

  state.selectedYear = year;
  renderYearOptions();
  closeYearDropdown();
  closeMonthDropdown();
  setDefaultDate(getSelectedContextDate());
  render();
}

function toggleYearDropdown(event) {
  event.stopPropagation();
  closeMonthDropdown();
  const isOpen = !elements.heroYearDropdown.hidden;
  setYearDropdownState(!isOpen);
}

function toggleMonthDropdown(event) {
  event.stopPropagation();
  closeYearDropdown();
  const isOpen = !elements.heroMonthDropdown.hidden;
  setMonthDropdownState(!isOpen);
}

function closeMonthDropdown() {
  setMonthDropdownState(false);
}

function closeYearDropdown() {
  setYearDropdownState(false);
}

function setMonthDropdownState(isOpen) {
  elements.heroMonthDropdown.hidden = !isOpen;
  elements.heroMonthToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
  elements.heroMonthToggle.classList.toggle("is-open", isOpen);
}

function setYearDropdownState(isOpen) {
  elements.heroYearDropdown.hidden = !isOpen;
  elements.heroYearToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
  elements.heroYearToggle.classList.toggle("is-open", isOpen);
}

function handleDocumentClick(event) {
  if (
    !elements.heroYearDropdown.hidden
    && !elements.heroYearPicker?.contains(event.target)
  ) {
    closeYearDropdown();
  }

  if (
    !elements.heroMonthDropdown.hidden
    && !elements.heroMonthPicker?.contains(event.target)
  ) {
    closeMonthDropdown();
  }

  if (
    !elements.mobileFormMenu.hidden
    && !elements.mobileFormMenu.contains(event.target)
    && !elements.mobileFormToggle.contains(event.target)
  ) {
    closeMobileMenu();
  }
}

function render() {
  const visibleEntries = getVisibleEntries();
  renderSummary(visibleEntries);
  renderTable(visibleEntries);
  renderYearOptions();
  updateMonthLabels();
  updateMonthButtons();
}

function renderSummary(entries) {
  const totals = entries.reduce(
    (accumulator, entry) => {
      if (entry.flow === "Entrada") {
        accumulator.income += entry.value;
      } else {
        accumulator.expense += entry.value;
      }
      return accumulator;
    },
    { income: 0, expense: 0 },
  );

  const balance = totals.income - totals.expense;

  elements.incomeTotal.textContent = formatCurrency(totals.income);
  elements.expenseTotal.textContent = formatCurrency(totals.expense);
  elements.balanceTotal.textContent = formatCurrency(balance);
  elements.monthCardLabel.textContent = String(entries.length);
}

function renderTable(entries) {
  if (entries.length === 0) {
    elements.entriesBody.innerHTML = `
      <tr class="empty-row">
        <td colspan="8">Nenhum lançamento cadastrado.</td>
      </tr>
    `;
    return;
  }

  let runningBalance = 0;

  elements.entriesBody.innerHTML = entries
    .map((entry) => {
      const incomeValue = entry.flow === "Entrada" ? entry.value : 0;
      const expenseValue = entry.flow === "Saída" ? entry.value : 0;
      runningBalance += incomeValue - expenseValue;

      return `
        <tr>
          <td data-label="DATA">${formatDate(entry.date)}</td>
          <td data-label="HISTÓRICO">${escapeHtml(entry.history)}</td>
          <td data-label="CATEGORIA">${escapeHtml(entry.category)}</td>
          <td data-label="SUBCATEGORIA">${escapeHtml(entry.subcategory)}</td>
          <td data-label="ENTRADA" class="money income">${incomeValue ? formatCurrency(incomeValue) : "-"}</td>
          <td data-label="SAÍDA" class="money expense">${expenseValue ? formatCurrency(expenseValue) : "-"}</td>
          <td data-label="SALDO">${formatCurrency(runningBalance)}</td>
          <td data-label="AÇÕES">
            <button type="button" class="action-delete" data-delete-id="${entry.id}">Excluir</button>
          </td>
        </tr>
      `;
    })
    .join("");
}

function updateMonthLabels() {
  const contextDate = getSelectedContextDate();
  const monthName = formatMonthYear(contextDate);

  elements.heroYearLabel.textContent = String(state.selectedYear);
  elements.ledgerMonthLabel.textContent = monthName;
}

function updateMonthButtons() {
  for (const button of elements.monthButtons) {
    const monthIndex = Number(button.dataset.monthButton);
    button.classList.toggle("is-active", monthIndex === state.selectedMonthIndex);
    button.setAttribute("aria-pressed", monthIndex === state.selectedMonthIndex ? "true" : "false");
    button.title = `${MONTH_SHORT_LABELS[monthIndex]} / ${state.selectedYear}`;
  }

  elements.heroMonthToggleLabel.textContent = MONTH_FULL_LABELS[state.selectedMonthIndex];
}

function setActiveMonthButton(activeButton) {
  for (const button of elements.monthButtons) {
    const isActive = button === activeButton;
    button.classList.toggle("is-active", isActive);
    button.setAttribute("aria-pressed", isActive ? "true" : "false");
  }
}

function toggleMobileMenu(event) {
  event.stopPropagation();
  if (!isMobileViewport()) return;

  const isOpen = !elements.mobileFormMenu.hidden;
  setMobileMenuState(!isOpen);
}

function closeMobileMenu() {
  setMobileMenuState(false);
}

function setMobileMenuState(isOpen) {
  elements.mobileFormMenu.hidden = !isOpen;
  elements.mobileFormToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
  elements.mobileFormToggle.classList.toggle("is-open", isOpen);
}

function openMobileFormFromMenu() {
  closeMobileMenu();
  setMobileFormState(true);
}

function closeMobileForm() {
  setMobileFormState(false);
}

function setMobileFormState(isOpen) {
  if (!isMobileViewport() && isOpen) return;

  elements.formPanel.classList.toggle("is-mobile-open", isOpen);
  elements.mobileFormBackdrop.hidden = !isOpen;
  elements.mobileFormBackdrop.classList.toggle("is-open", isOpen);
  document.body.classList.toggle("mobile-form-open", isOpen);

  if (isOpen) {
    closeMobileMenu();
    closeMonthDropdown();
    closeYearDropdown();
  }
}

function handleViewportResize() {
  if (!isMobileViewport()) {
    closeMobileMenu();
    closeMobileForm();
  }
}

function renderYearOptions() {
  const years = [];
  for (let year = state.selectedYear - 4; year <= state.selectedYear + 4; year += 1) {
    years.push(year);
  }

  elements.heroYearDropdown.innerHTML = years
    .map((year) => `
      <button
        type="button"
        class="hero-year-dropdown-button${year === state.selectedYear ? " is-active" : ""}"
        data-year-button="${year}"
        aria-pressed="${year === state.selectedYear ? "true" : "false"}"
      >
        ${year}
      </button>
    `)
    .join("");

  for (const button of elements.heroYearDropdown.querySelectorAll("[data-year-button]")) {
    button.addEventListener("click", handleYearSelect);
  }
}

function applyLearnedClassification() {
  const learned = getLearnedClassification(elements.history.value, elements.flow.value);
  if (!learned) return;

  if (elements.category.value !== learned.category) {
    elements.category.value = learned.category;
    updateSubcategories();
  }

  if ([...elements.subcategory.options].some((option) => option.value === learned.subcategory)) {
    elements.subcategory.value = learned.subcategory;
  }
}

function getLearnedClassification(history, flow) {
  const normalizedHistory = normalizeText(history);
  if (!normalizedHistory) return null;

  const exactMatch = state.memory.samples.find(
    (sample) => sample.flow === flow && sample.history === normalizedHistory,
  );
  if (exactMatch) {
    return sampleToClassification(exactMatch);
  }

  const scoredCandidates = state.memory.samples
    .filter((sample) => sample.flow === flow)
    .map((sample) => ({
      sample,
      score: scoreHistorySimilarity(normalizedHistory, sample.history, sample.count),
    }))
    .filter((item) => item.score >= MEMORY_MATCH_THRESHOLD);

  if (scoredCandidates.length === 0) {
    return getRuleBasedClassification(normalizedHistory, flow);
  }

  const groupedByClassification = new Map();
  for (const { sample, score } of scoredCandidates) {
    const key = `${sample.category}::${sample.subcategory}`;
    const current = groupedByClassification.get(key) || { score: 0, sample, bestSingleScore: 0 };
    current.score += score;
    if (score > current.bestSingleScore) {
      current.bestSingleScore = score;
      current.sample = sample;
    }
    groupedByClassification.set(key, current);
  }

  const best = [...groupedByClassification.values()]
    .sort((left, right) => right.score - left.score)[0];

  if (best) {
    return sampleToClassification(best.sample);
  }

  return getRuleBasedClassification(normalizedHistory, flow);
}

function rememberClassification(entry) {
  const normalizedHistory = normalizeText(entry.history);
  if (!normalizedHistory) return;

  const existingSample = state.memory.samples.find(
    (sample) => sample.flow === entry.flow && sample.history === normalizedHistory,
  );

  if (existingSample) {
    existingSample.category = entry.category;
    existingSample.subcategory = entry.subcategory;
    existingSample.count += 1;
    existingSample.updatedAt = Date.now();
  } else {
    state.memory.samples.push({
      flow: entry.flow,
      history: normalizedHistory,
      category: entry.category,
      subcategory: entry.subcategory,
      count: 1,
      updatedAt: Date.now(),
    });
  }

  persistClassificationMemory();
}

function rebuildClassificationMemory() {
  state.memory = buildMemoryFromEntries(state.entries);
  persistClassificationMemory();
}

function loadEntries() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (!saved) return [];

  try {
    const parsed = JSON.parse(saved);
    if (!Array.isArray(parsed) || isLegacySeedData(parsed)) {
      return [];
    }

    return parsed
      .filter(isValidEntryLike)
      .map(sanitizeEntry)
      .filter((entry) => entry.category && entry.subcategory);
  } catch (error) {
    return [];
  }
}

function loadClassificationMemory(entries) {
  const saved = localStorage.getItem(MEMORY_KEY);
  if (!saved) {
    return buildMemoryFromEntries(entries);
  }

  try {
    const parsed = JSON.parse(saved);
    if (parsed?.version && Array.isArray(parsed.samples)) {
      return {
        version: MEMORY_VERSION,
        samples: parsed.samples
          .filter(isValidMemorySample)
          .map(normalizeMemorySample)
          .filter(Boolean),
      };
    }

    if (parsed && typeof parsed === "object") {
      return convertLegacyMemory(parsed);
    }

    return buildMemoryFromEntries(entries);
  } catch (error) {
    return buildMemoryFromEntries(entries);
  }
}

function persistEntries() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state.entries));
}

function persistClassificationMemory() {
  localStorage.setItem(MEMORY_KEY, JSON.stringify(state.memory));
}

function buildMemoryFromEntries(entries) {
  const memory = {
    version: MEMORY_VERSION,
    samples: [],
  };

  for (const entry of entries) {
    const normalizedHistory = normalizeText(entry.history);
    if (!normalizedHistory) continue;

    const existingSample = memory.samples.find(
      (sample) => sample.flow === entry.flow && sample.history === normalizedHistory,
    );

    if (existingSample) {
      existingSample.category = entry.category;
      existingSample.subcategory = entry.subcategory;
      existingSample.count += 1;
      existingSample.updatedAt = Date.now();
    } else {
      memory.samples.push({
        flow: entry.flow,
        history: normalizedHistory,
        category: entry.category,
        subcategory: entry.subcategory,
        count: 1,
        updatedAt: Date.now(),
      });
    }
  }

  return memory;
}

function convertLegacyMemory(legacyMemory) {
  const memory = {
    version: MEMORY_VERSION,
    samples: [],
  };

  for (const [memoryKey, classification] of Object.entries(legacyMemory)) {
    const [flow, history] = splitMemoryKey(memoryKey);
    if (!flow || !history || !classification?.category || !classification?.subcategory) {
      continue;
    }

    const normalizedSample = normalizeMemorySample({
      flow,
      history,
      category: classification.category,
      subcategory: classification.subcategory,
      count: 1,
      updatedAt: Date.now(),
    });

    if (normalizedSample) {
      memory.samples.push(normalizedSample);
    }
  }

  return memory;
}

function sanitizeEntry(entry) {
  const flow = ["Entrada", "Saída"].includes(entry.flow) ? entry.flow : "Saída";
  const fallback = getFallbackClassification(flow);

  const category = normalizeCategory(flow, entry.category, entry.subcategory) || fallback.category;
  const subcategory = normalizeSubcategory(flow, entry.category, entry.subcategory) || fallback.subcategory;

  return {
    id: entry.id || createId(),
    flow,
    date: normalizeDate(entry.date),
    history: String(entry.history ?? "").trim().toUpperCase(),
    category,
    subcategory,
    value: Number(entry.value),
  };
}

function isValidEntryLike(entry) {
  return entry
    && typeof entry === "object"
    && Number(entry.value) > 0
    && typeof entry.history === "string"
    && typeof entry.date === "string";
}

function isValidMemorySample(sample) {
  return sample
    && typeof sample === "object"
    && ["Entrada", "Saída"].includes(sample.flow)
    && typeof sample.history === "string"
    && typeof sample.category === "string"
    && typeof sample.subcategory === "string";
}

function sampleToClassification(sample) {
  return {
    category: sample.category,
    subcategory: sample.subcategory,
  };
}

function normalizeDate(value) {
  if (/^\d{4}-\d{2}-\d{2}$/.test(String(value))) {
    return String(value);
  }

  const parts = String(value ?? "").split("/");
  if (parts.length === 3) {
    const [day, month, year] = parts;
    return `${year}-${month.padStart(2, "0")}-${day.padStart(2, "0")}`;
  }

  return new Date().toISOString().slice(0, 10);
}

function normalizeCategory(flow, category, subcategory = "") {
  const currentMap = categoryMap[flow];
  if (!currentMap) return "";
  if (currentMap[category]) return category;

  const normalizedCategory = normalizeText(category);
  const normalizedSubcategory = normalizeText(subcategory);
  const inferredCategory = inferCategoryFromSubcategory(flow, normalizedSubcategory);
  if (inferredCategory) return inferredCategory;

  if (flow === "Entrada") {
    if (normalizedCategory === "TRABALHO NO EXTERIOR") return "Trabalho";
    if (normalizedCategory === "RECURSOS PROPRIOS") return "Recursos Próprios";
    if (normalizedCategory === "REEMBOLSOS E AJUSTES") return "Reembolsos & Créditos";
    if (normalizedCategory === "RENDIMENTOS FINANCEIROS") return "Recursos Próprios";
    if (normalizedCategory === "VENDA DE ATIVOS PESSOAIS") return "Vendas & Extras";
    if (normalizedCategory === "OUTROS INGRESSOS") return "Outros";
    if (normalizedCategory === "APOIO FINANCEIRO") {
      return isFamilySupportSubcategory(normalizedSubcategory)
        ? "Apoio Familiar"
        : "Educação & Bolsas";
    }
    if (normalizedCategory === "FINANCEIRO") {
      return isCreditSubcategory(normalizedSubcategory)
        ? "Reembolsos & Créditos"
        : "Outros";
    }
  }

  if (flow === "Saída") {
    if (["PRE EMBARQUE E BUROCRACIA", "BUROCRACIA LOCAL"].includes(normalizedCategory)) return "Pré-viagem";
    if (normalizedCategory === "PRE VIAGEM") {
      if (["MATRICULA", "MATRÍCULA", "CURSO", "MENSALIDADE", "MATERIAL DIDATICO", "MATERIAL DIDÁTICO", "IELTS", "TOEFL", "PROVA"].some((term) => normalizedSubcategory.includes(term))) {
        return "Estudos";
      }
      if (["IOF", "SPREAD", "TARIFA", "TAXA BANCARIA", "TAXA BANCÁRIA"].some((term) => normalizedSubcategory.includes(term))) {
        return "Comunicação & Serviços";
      }
      return "Pré-viagem";
    }
    if (normalizedCategory === "MORADIA" || normalizedCategory === "INSTALACAO") return "Moradia";
    if (normalizedCategory === "ALIMENTACAO") return "Alimentação";
    if (normalizedCategory === "TRANSPORTE") return "Transporte";
    if (["EDUCACAO", "ESTUDOS CONTINUOS", "ESTUDOS CONTÍNUOS"].includes(normalizedCategory)) return "Estudos";
    if (["COMUNICACAO E TECNOLOGIA", "TECNOLOGIA", "FINANCEIRO", "TAXAS FINANCEIRAS", "TAXAS E SERVICOS FINANCEIROS", "TAXAS E SERVIÇOS FINANCEIROS"].includes(normalizedCategory)) {
      return isCommunicationSubcategory(normalizedSubcategory)
        ? "Comunicação & Serviços"
        : "Pré-viagem";
    }
    if (["LAZER", "LAZER E ESTILO DE VIDA", "COMPRAS PESSOAIS", "SAUDE", "EMERGENCIA", "EMERGÊNCIA", "OUTROS", "DESPESAS PESSOAIS", "RESERVA DE EMERGENCIA", "RESERVA DE EMERGÊNCIA"].includes(normalizedCategory)) {
      return "Estilo de vida & Pessoal";
    }
  }

  return "";
}

function normalizeSubcategory(flow, category, subcategory) {
  const normalizedCategory = normalizeCategory(flow, category, subcategory);
  if (!normalizedCategory) return "";

  const availableSubcategories = categoryMap[flow]?.[normalizedCategory] || [];
  const directMatch = findMatchingSubcategory(availableSubcategories, subcategory);
  if (directMatch) return directMatch;

  const normalizedSubcategory = normalizeText(subcategory);

  if (flow === "Entrada") {
    const aliases = {
      "Trabalho": {
        "SALARIO": "Trabalho de período integral",
        "SALÁRIO": "Trabalho de período integral",
        "PART TIME": "Trabalho de meio período",
        "PART-TIME": "Trabalho de meio período",
        "MEIO PERIODO": "Trabalho de meio período",
        "MEIO PERÍODO": "Trabalho de meio período",
        "FREELANCE": "Freelance",
        "GORJETA": "Gorjetas",
        "GORJETAS": "Gorjetas",
        "BONUS": "Bônus",
        "BÔNUS": "Bônus",
        "COMISSAO": "Bônus",
        "COMISSÃO": "Bônus",
        "HORAS EXTRAS": "Bônus",
      },
      "Educação & Bolsas": {
        "BOLSA": "Bolsa parcial",
        "BOLSA PARCIAL": "Bolsa parcial",
        "BOLSA INTEGRAL": "Bolsa integral",
        "AUXILIO MENSAL": "Auxílio mensal",
        "AUXÍLIO MENSAL": "Auxílio mensal",
        "REEMBOLSO ACADEMICO": "Reembolso acadêmico",
        "REEMBOLSO ACADÊMICO": "Reembolso acadêmico",
        "INCENTIVO": "Incentivos",
      },
      "Apoio Familiar": {
        "MESADA": "Mesada",
        "TRANSFERENCIA MENSAL": "Transferência mensal",
        "TRANSFERÊNCIA MENSAL": "Transferência mensal",
        "APORTE FAMILIAR": "Transferência mensal",
        "AJUDA FAMILIAR": "Ajuda emergencial",
        "AJUDA EMERGENCIAL": "Ajuda emergencial",
        "PAGAMENTO DE DESPESAS": "Pagamento de despesas",
        "ENVIO OCASIONAL": "Envio ocasional",
      },
      "Recursos Próprios": {
        "POUPANCA": "Poupança",
        "POUPANÇA": "Poupança",
        "RENDIMENTO": "Investimentos",
        "INVESTIMENTOS": "Investimentos",
        "RESERVA FINANCEIRA": "Reserva mensal",
        "RESERVA MENSAL": "Reserva mensal",
        "DINHEIRO INICIAL": "Dinheiro inicial",
        "APORTE INICIAL": "Dinheiro inicial",
        "VENDA DE ATIVOS": "Venda de ativos",
      },
      "Reembolsos & Créditos": {
        "CASHBACK": "Cashback",
        "ESTORNO": "Estornos",
        "ESTORNOS": "Estornos",
        "REEMBOLSO": "Reembolsos",
        "REEMBOLSOS": "Reembolsos",
        "REEMBOLSO BANCARIO": "Reembolsos",
        "REEMBOLSO BANCÁRIO": "Reembolsos",
        "CREDITO BANCARIO": "Créditos bancários",
        "CRÉDITO BANCÁRIO": "Créditos bancários",
        "BENEFICIO": "Benefícios",
        "BENEFÍCIO": "Benefícios",
      },
      "Vendas & Extras": {
        "VENDA DE MOVEIS": "Venda de itens",
        "VENDA DE MÓVEIS": "Venda de itens",
        "VENDA DE ITENS": "Venda de itens",
        "REVENDA": "Revenda",
        "SERVICOS OCASIONAIS": "Serviços ocasionais",
        "SERVIÇOS OCASIONAIS": "Serviços ocasionais",
        "TRABALHOS INFORMAIS": "Trabalhos informais",
        "ITENS USADOS": "Itens usados",
      },
      "Outros": {
        "PRESENTE": "Presentes",
        "PRESENTES": "Presentes",
        "DOACAO": "Doações",
        "DOAÇÃO": "Doações",
        "GANHO INESPERADO": "Ganhos inesperados",
        "AJUSTE DE CAMBIO": "Ajustes financeiros",
        "AJUSTE DE CÂMBIO": "Ajustes financeiros",
        "AJUSTE FINANCEIRO": "Ajustes financeiros",
        "EXTRAS": "Extras",
      },
    };

    return aliases[normalizedCategory]?.[normalizedSubcategory] || availableSubcategories[0];
  }

  const expenseAliases = {
    "Pré-viagem": {
      "DOCUMENTACAO": "Passaporte e visto",
      "DOCUMENTAÇÃO": "Passaporte e visto",
      "PASSAPORTE": "Passaporte e visto",
      "VISTO": "Passaporte e visto",
      "TRADUCOES": "Passaporte e visto",
      "TRADUÇÕES": "Passaporte e visto",
      "TAXAS CONSULARES": "Passaporte e visto",
      "PASSAGEM AEREA": "Passagem aérea",
      "PASSAGEM AÉREA": "Passagem aérea",
      "BAGAGEM EXTRA": "Passagem aérea",
      "TRANSFER AEROPORTO": "Passagem aérea",
      "SEGURO": "Seguro",
      "PREPARACAO": "Preparação",
      "PREPARAÇÃO": "Preparação",
      "TAXAS INICIAIS": "Taxas iniciais",
      "TAXA INICIAL": "Taxas iniciais",
      "IOF": "Taxas iniciais",
    },
    "Moradia": {
      "ALUGUEL": "Aluguel / acomodação",
      "RESIDENCIA ESTUDANTIL": "Aluguel / acomodação",
      "RESIDÊNCIA ESTUDANTIL": "Aluguel / acomodação",
      "HOMESTAY": "Aluguel / acomodação",
      "CONDOMINIO": "Contas",
      "CONDOMÍNIO": "Contas",
      "ENERGIA": "Contas",
      "AGUA": "Contas",
      "ÁGUA": "Contas",
      "GAS": "Contas",
      "GÁS": "Contas",
      "CONTAS": "Contas",
      "PRODUTOS DE LIMPEZA": "Contas",
      "INTERNET": "Internet",
      "CAUCAO": "Caução",
      "CAUÇÃO": "Caução",
      "DEPOSITO": "Caução",
      "DEPÓSITO": "Caução",
      "MOVEIS": "Manutenção",
      "MÓVEIS": "Manutenção",
      "MOBILIA": "Manutenção",
      "MOBÍLIA": "Manutenção",
    },
    "Alimentação": {
      "SUPERMERCADO": "Supermercado",
      "RESTAURANTE": "Restaurantes",
      "RESTAURANTES": "Restaurantes",
      "FAST FOOD": "Fast food",
      "DELIVERY": "Delivery",
      "CAFE": "Café/snacks",
      "CAFÉ": "Café/snacks",
      "SNACKS": "Café/snacks",
      "LANCHE": "Café/snacks",
    },
    "Transporte": {
      "TRANSPORTE PUBLICO": "Transporte público",
      "TRANSPORTE PÚBLICO": "Transporte público",
      "PASSE MENSAL": "Passe mensal",
      "TAXI UBER": "Apps (ex: Uber)",
      "TAXI/UBER": "Apps (ex: Uber)",
      "APLICATIVOS": "Apps (ex: Uber)",
      "APPS": "Apps (ex: Uber)",
      "BICICLETA": "Bicicleta",
      "VIAGENS INTERMUNICIPAIS": "Viagens locais",
      "VIAGEM DENTRO DO PAIS": "Viagens locais",
      "VIAGEM DENTRO DO PAÍS": "Viagens locais",
      "PASSAGEM RODOVIARIA": "Viagens locais",
      "PASSAGEM RODOVIÁRIA": "Viagens locais",
    },
    "Estudos": {
      "MENSALIDADE": "Pagamento do curso",
      "CURSO": "Pagamento do curso",
      "PAGAMENTO DO CURSO": "Pagamento do curso",
      "MATERIAL ESCOLAR": "Material didático",
      "MATERIAIS": "Material didático",
      "MATERIAL INICIAL": "Material didático",
      "TAXAS ACADEMICAS": "Taxas acadêmicas",
      "TAXAS ACADÊMICAS": "Taxas acadêmicas",
      "CERTIFICACOES": "Provas (ex: IELTS, TOEFL)",
      "CERTIFICAÇÕES": "Provas (ex: IELTS, TOEFL)",
      "EXAMES": "Provas (ex: IELTS, TOEFL)",
    },
    "Comunicação & Serviços": {
      "CELULAR": "Celular",
      "PLANO DE CELULAR": "Celular",
      "INTERNET": "Internet",
      "APPS PAGOS": "Apps pagos",
      "TAXAS FINANCEIRAS": "Taxas bancárias",
      "TARIFAS BANCARIAS": "Taxas bancárias",
      "TARIFAS BANCÁRIAS": "Taxas bancárias",
      "TRANSFERENCIAS": "Taxas bancárias",
      "TRANSFERÊNCIAS": "Taxas bancárias",
      "SAQUES INTERNACIONAIS": "Taxas bancárias",
      "SPREAD CAMBIAL": "Taxas bancárias",
      "IOF": "Taxas bancárias",
      "ASSINATURAS": "Assinaturas",
    },
    "Estilo de vida & Pessoal": {
      "FESTAS": "Lazer",
      "BARES": "Lazer",
      "CINEMA": "Lazer",
      "EVENTOS": "Lazer",
      "PASSEIOS TURISTICOS": "Lazer",
      "PASSEIOS TURÍSTICOS": "Lazer",
      "LAZER": "Lazer",
      "VIAGENS": "Viagens",
      "ROUPAS": "Roupas",
      "COSMETICOS": "Higiene",
      "COSMÉTICOS": "Higiene",
      "HIGIENE PESSOAL": "Higiene",
      "SAUDE": "Saúde / imprevistos",
      "SAÚDE": "Saúde / imprevistos",
      "CONSULTA": "Saúde / imprevistos",
      "CONSULTAS": "Saúde / imprevistos",
      "MEDICAMENTOS": "Saúde / imprevistos",
      "EXAMES": "Saúde / imprevistos",
      "DENTISTA": "Saúde / imprevistos",
      "IMPREVISTOS": "Saúde / imprevistos",
      "MULTAS": "Saúde / imprevistos",
      "PERDA OU ROUBO": "Saúde / imprevistos",
      "PERDA DE ITENS": "Saúde / imprevistos",
      "MUDANCA DE ACOMODACAO": "Saúde / imprevistos",
      "MUDANÇA DE ACOMODAÇÃO": "Saúde / imprevistos",
      "RESERVA DE EMERGENCIA": "Saúde / imprevistos",
      "RESERVA DE EMERGÊNCIA": "Saúde / imprevistos",
      "EMERGENCIAS": "Saúde / imprevistos",
      "EMERGÊNCIAS": "Saúde / imprevistos",
    },
  };

  return expenseAliases[normalizedCategory]?.[normalizedSubcategory] || availableSubcategories[0];
}

function normalizeMemorySample(sample) {
  const flow = sample.flow;
  const fallback = getFallbackClassification(flow);
  const category = normalizeCategory(flow, sample.category, sample.subcategory) || fallback.category;
  const subcategory = normalizeSubcategory(flow, sample.category, sample.subcategory) || fallback.subcategory;

  return {
    ...sample,
    category,
    subcategory,
    history: normalizeText(sample.history),
  };
}

function getFallbackClassification(flow) {
  return flow === "Entrada"
    ? { category: "Outros", subcategory: "Extras" }
    : { category: "Estilo de vida & Pessoal", subcategory: "Saúde / imprevistos" };
}

function getVisibleEntries() {
  return getSortedEntries().filter((entry) =>
    getYearFromDate(entry.date) === state.selectedYear
    && getMonthIndexFromDate(entry.date) === state.selectedMonthIndex,
  );
}

function getSortedEntries() {
  return [...state.entries].sort((left, right) => {
    const leftDate = new Date(left.date).getTime();
    const rightDate = new Date(right.date).getTime();
    if (leftDate !== rightDate) return leftDate - rightDate;
    return left.id.localeCompare(right.id);
  });
}

function getInitialMonthContext(entries) {
  const latestEntry = getLatestEntry(entries);
  const referenceDate = latestEntry ? new Date(`${latestEntry.date}T12:00:00`) : new Date();

  return {
    monthIndex: referenceDate.getMonth(),
    year: referenceDate.getFullYear(),
  };
}

function getLatestEntry(entries) {
  return getSortedEntriesFrom(entries).at(-1) || null;
}

function getSortedEntriesFrom(entries) {
  return [...entries].sort((left, right) => {
    const leftDate = new Date(left.date).getTime();
    const rightDate = new Date(right.date).getTime();
    if (leftDate !== rightDate) return leftDate - rightDate;
    return String(left.id).localeCompare(String(right.id));
  });
}

function getSelectedContextDate() {
  const today = new Date();
  const day = elements.date?.value
    ? Number(elements.date.value.split("-")[2])
    : today.getDate();

  return createDateFromContext(state.selectedYear, state.selectedMonthIndex, day);
}

function createDateFromContext(year, monthIndex, day = 1) {
  const lastDayOfMonth = new Date(year, monthIndex + 1, 0).getDate();
  const safeDay = Math.min(Math.max(day, 1), lastDayOfMonth);
  return new Date(year, monthIndex, safeDay, 12, 0, 0);
}

function getYearFromDate(value) {
  return Number(String(value).slice(0, 4));
}

function getMonthIndexFromDate(value) {
  return Number(String(value).slice(5, 7)) - 1;
}

function toIsoDate(value) {
  const date = value instanceof Date ? value : new Date(value);
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function inferCategoryFromSubcategory(flow, normalizedSubcategory) {
  if (!normalizedSubcategory) return "";

  const matches = Object.entries(categoryMap[flow] || {})
    .filter(([, subcategories]) =>
      subcategories.some((subcategory) => normalizeText(subcategory) === normalizedSubcategory),
    )
    .map(([category]) => category);

  return matches.length === 1 ? matches[0] : "";
}

function findMatchingSubcategory(availableSubcategories, value) {
  const normalizedValue = normalizeText(value);
  if (!normalizedValue) return "";

  return availableSubcategories.find((subcategory) => normalizeText(subcategory) === normalizedValue)
    || availableSubcategories.find((subcategory) => {
      const normalizedSubcategory = normalizeText(subcategory);
      return normalizedSubcategory.includes(normalizedValue) || normalizedValue.includes(normalizedSubcategory);
    })
    || "";
}

function isFamilySupportSubcategory(normalizedSubcategory) {
  return [
    "MESADA",
    "TRANSFERENCIA MENSAL",
    "TRANSFERÊNCIA MENSAL",
    "AJUDA FAMILIAR",
    "AJUDA EMERGENCIAL",
    "PAGAMENTO DE DESPESAS",
    "ENVIO OCASIONAL",
    "APORTE FAMILIAR",
  ].includes(normalizedSubcategory);
}

function isCreditSubcategory(normalizedSubcategory) {
  return [
    "CASHBACK",
    "ESTORNO",
    "ESTORNOS",
    "REEMBOLSO",
    "REEMBOLSOS",
    "CREDITO BANCARIO",
    "CRÉDITO BANCÁRIO",
    "BENEFICIO",
    "BENEFÍCIO",
  ].includes(normalizedSubcategory);
}

function isCommunicationSubcategory(normalizedSubcategory) {
  return [
    "CELULAR",
    "INTERNET",
    "APPS PAGOS",
    "TAXAS BANCARIAS",
    "TAXAS BANCÁRIAS",
    "ASSINATURAS",
    "SAQUES INTERNACIONAIS",
    "TRANSFERENCIAS",
    "TRANSFERÊNCIAS",
    "SPREAD CAMBIAL",
  ].includes(normalizedSubcategory);
}

function formatCurrency(value) {
  return new Intl.NumberFormat("ja-JP", {
    style: "currency",
    currency: "JPY",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(Math.round(Number(value) || 0));
}

function formatDate(value) {
  const [year, month, day] = value.split("-");
  return `${day}/${month}/${year}`;
}

function formatMonth(value) {
  return new Intl.DateTimeFormat("pt-BR", { month: "long" })
    .format(getDateValue(value))
    .replace(/^\w/, (character) => character.toUpperCase());
}

function formatMonthYear(value) {
  return new Intl.DateTimeFormat("pt-BR", { month: "long", year: "numeric" })
    .format(getDateValue(value))
    .replace(/^\w/, (character) => character.toUpperCase());
}

function getDateValue(value) {
  if (value instanceof Date) {
    return value;
  }

  return new Date(`${value}T12:00:00`);
}

function isMobileViewport() {
  return window.matchMedia("(max-width: 760px)").matches;
}

function showFeedback(message, type) {
  elements.feedback.textContent = message;
  elements.feedback.className = `form-feedback ${type}`;
}

function createId() {
  return `${Date.now()}-${Math.random().toString(16).slice(2, 10)}`;
}

function getCategoryMapByFlow() {
  return categoryMap[elements.flow.value] || categoryMap.Entrada;
}

function isLegacySeedData(entries) {
  return entries.length === 1
    && normalizeDate(entries[0].date) === "2026-01-27"
    && String(entries[0].history || "").trim().toUpperCase() === "PART-TIME SALARY CAFE"
    && Number(entries[0].value) === 100;
}

function normalizeText(value) {
  return String(value ?? "")
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toUpperCase()
    .replace(/\s+/g, " ")
    .trim();
}

function tokenizeText(value) {
  return normalizeText(value)
    .match(/[A-Z0-9\u3040-\u30ff\u4e00-\u9faf]+/g)
    ?.filter((token) => token.length > 1 && !STOP_WORDS.has(token)) ?? [];
}

function scoreHistorySimilarity(currentHistory, savedHistory, usageCount = 1) {
  if (currentHistory === savedHistory) return 1;
  if (currentHistory.includes(savedHistory) || savedHistory.includes(currentHistory)) return 0.92;

  const currentTokens = new Set(tokenizeText(currentHistory));
  const savedTokens = new Set(tokenizeText(savedHistory));
  if (currentTokens.size === 0 || savedTokens.size === 0) return 0;

  let intersection = 0;
  for (const token of currentTokens) {
    if (savedTokens.has(token)) {
      intersection += 1;
    }
  }

  const union = new Set([...currentTokens, ...savedTokens]).size;
  const jaccard = union === 0 ? 0 : intersection / union;
  const firstTokenBonus = firstMeaningfulToken(currentHistory) === firstMeaningfulToken(savedHistory) ? 0.08 : 0;
  const usageBonus = Math.min(usageCount, 5) * 0.02;

  return Math.min(0.99, jaccard + firstTokenBonus + usageBonus);
}

function firstMeaningfulToken(value) {
  return tokenizeText(value)[0] || "";
}

function getRuleBasedClassification(normalizedHistory, flow) {
  const tokens = new Set(tokenizeText(normalizedHistory));
  let bestRule = null;
  let bestScore = 0;

  for (const rule of classificationRules) {
    if (rule.flow !== flow) continue;

    let score = 0;
    for (const term of rule.terms) {
      const normalizedTerm = normalizeText(term);
      if (normalizedHistory.includes(normalizedTerm) || tokens.has(normalizedTerm)) {
        score += normalizedTerm.includes(" ") ? 4 : 2;
      }
    }

    score += getRuleContextBonus(rule, normalizedHistory);

    if (score > bestScore) {
      bestScore = score;
      bestRule = rule;
    }
  }

  if (!bestRule || bestScore === 0) {
    return null;
  }

  return {
    category: bestRule.category,
    subcategory: bestRule.subcategory,
  };
}

function getRuleContextBonus(rule, normalizedHistory) {
  let score = 0;

  if (rule.category === "Moradia" && normalizedHistory.includes("MONTHLY")) score += 2;
  if (rule.category === "Trabalho" && normalizedHistory.includes("PART-TIME")) score += 2;
  if (rule.category === "Pré-viagem" && (normalizedHistory.includes("EMBASSY") || normalizedHistory.includes("CONSULATE"))) score += 1;
  if (rule.category === "Comunicação & Serviços" && (normalizedHistory.includes("PLAN") || normalizedHistory.includes("DEVICE"))) score += 1;
  if (rule.category === "Estilo de vida & Pessoal" && (normalizedHistory.includes("FUN") || normalizedHistory.includes("LEISURE"))) score += 1;
  if (rule.category === "Estudos" && (normalizedHistory.includes("STUDENT") || normalizedHistory.includes("SCHOOL"))) score += 1;

  return score;
}

function createClassificationRule(flow, category, subcategory, terms) {
  return { flow, category, subcategory, terms };
}

function splitMemoryKey(memoryKey) {
  const separatorIndex = memoryKey.indexOf("::");
  if (separatorIndex === -1) return ["", memoryKey];
  return [memoryKey.slice(0, separatorIndex), memoryKey.slice(separatorIndex + 2)];
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}
