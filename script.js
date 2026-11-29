/* =========================
   VIVASUS - JAVASCRIPT
========================= */

const $ = (id) => document.getElementById(id);

function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[char]);
}

/* =========================
   MODAL DE INFORMAÇÕES
========================= */

function info(title, message) {
    $("modalTitle").textContent = title;
    $("modalBody").textContent = message;
    $("modal").classList.add("show");
    $("modal").setAttribute("aria-hidden", "false");
}

function closeModal() {
    $("modal").classList.remove("show");
    $("modal").setAttribute("aria-hidden", "true");
}

/* =========================
   UNIDADES
========================= */

const units = [
    {
        id: 1,
        name: "UBS Central",
        address: "Rua das Flores, 120",
        hours: "08:00 às 18:00",
        lotacao: "baixa",
        patients: 12,
        professionals: 8
    },
    {
        id: 2,
        name: "Hospital Municipal",
        address: "Avenida Principal, 500",
        hours: "Atendimento 24 horas",
        lotacao: "alta",
        patients: 45,
        professionals: 18
    },
    {
        id: 3,
        name: "UBS Vila Rami",
        address: "Rua da Saúde, 85",
        hours: "07:00 às 17:00",
        lotacao: "media",
        patients: 25,
        professionals: 10
    },
    {
        id: 4,
        name: "UBS Jardim do Lago",
        address: "Rua das Palmeiras, 210",
        hours: "08:00 às 17:00",
        lotacao: "baixa",
        patients: 10,
        professionals: 7
    },
    {
        id: 5,
        name: "Pronto Atendimento Central",
        address: "Avenida dos Médicos, 300",
        hours: "Atendimento 24 horas",
        lotacao: "media",
        patients: 30,
        professionals: 15
    }
];

function renderUnits() {
    const container = $("units");
    if (!container) return;

    const search = $("unitSearch").value.toLowerCase();
    const filter = $("lotFilter").value;

    const filtered = units.filter(unit => {
        const matchesName = unit.name.toLowerCase().includes(search);
        const matchesLot = filter === "todos" || unit.lotacao === filter;
        return matchesName && matchesLot;
    });

    if (!filtered.length) {
        container.innerHTML = "<p>Nenhuma unidade encontrada.</p>";
        return;
    }

    container.innerHTML = filtered.map(unit => {
        const status = {
            baixa: "Baixa",
            media: "Média",
            alta: "Alta"
        }[unit.lotacao];

        const statusClass = {
            baixa: "green",
            media: "orange",
            alta: "red"
        }[unit.lotacao];

        return `
            <article class="unit-card">
                <span class="tag">UNIDADE DE SAÚDE</span>
                <h3>🏥 ${escapeHTML(unit.name)}</h3>
                <p>📍 ${escapeHTML(unit.address)}</p>
                <p>🕒 ${escapeHTML(unit.hours)}</p>
                <p>👥 ${unit.patients} pacientes</p>
                <p>👩‍⚕️ ${unit.professionals} profissionais</p>
                <p>Lotação: <strong class="${statusClass}">${status}</strong></p>
                <button type="button" onclick="showUnitDetails(${unit.id})">
                    Ver detalhes
                </button>
            </article>
        `;
    }).join("");
}

function showUnitDetails(id) {
    const unit = units.find(item => item.id === id);
    if (!unit) return;

    const status = {
        baixa: "Baixa",
        media: "Média",
        alta: "Alta"
    }[unit.lotacao];

    info(
        "Unidade de saúde",
        `${unit.name}
Endereço: ${unit.address}
Horário: ${unit.hours}
Pacientes registrados: ${unit.patients}
Profissionais: ${unit.professionals}
Lotação demonstrativa: ${status}`
    );
}

$("unitSearch").addEventListener("input", renderUnits);
$("lotFilter").addEventListener("change", renderUnits);

/* =========================
   PROFISSIONAIS
========================= */

const professionals = [
    { name: "Dra. Ana Oliveira", specialty: "Clínica Geral", unit: "UBS Central", available: true },
    { name: "Dr. Pedro Almeida", specialty: "Clínica Geral", unit: "UBS Central", available: true },
    { name: "Dra. Camila Ferreira", specialty: "Clínica Geral", unit: "UBS Jardim Saúde", available: true },

    { name: "Dr. Lucas Mendes", specialty: "Cardiologia", unit: "Hospital Municipal", available: true },
    { name: "Dra. Isabela Rocha", specialty: "Cardiologia", unit: "Centro de Atendimento", available: false },

    { name: "Dra. Mariana Costa", specialty: "Pediatria", unit: "UBS Jardim Saúde", available: true },
    { name: "Dr. Felipe Martins", specialty: "Pediatria", unit: "Hospital Municipal", available: true },

    { name: "Dra. Beatriz Lima", specialty: "Dermatologia", unit: "Centro de Atendimento", available: true },
    { name: "Dra. Laura Ribeiro", specialty: "Dermatologia", unit: "Hospital Municipal", available: false },

    { name: "Dr. Rafael Santos", specialty: "Ortopedia", unit: "Hospital Municipal", available: false },
    { name: "Dra. Júlia Carvalho", specialty: "Ortopedia", unit: "Centro de Atendimento", available: true },

    { name: "Dra. Renata Alves", specialty: "Ginecologia", unit: "UBS Central", available: true },
    { name: "Dr. Gustavo Nunes", specialty: "Ginecologia", unit: "Hospital Municipal", available: true },

    { name: "Dra. Patrícia Souza", specialty: "Obstetrícia", unit: "Hospital Municipal", available: true },
    { name: "Dr. André Barros", specialty: "Neurologia", unit: "Hospital Municipal", available: true },
    { name: "Dra. Fernanda Melo", specialty: "Neurologia", unit: "Centro de Atendimento", available: false },

    { name: "Dra. Aline Moreira", specialty: "Psiquiatria", unit: "Centro de Atendimento", available: true },
    { name: "Dr. Eduardo Freitas", specialty: "Psiquiatria", unit: "Hospital Municipal", available: true },

    { name: "Dra. Carolina Dias", specialty: "Endocrinologia", unit: "Centro de Atendimento", available: true },
    { name: "Dr. Marcelo Teixeira", specialty: "Gastroenterologia", unit: "Hospital Municipal", available: true },
    { name: "Dra. Bianca Ramos", specialty: "Pneumologia", unit: "Hospital Municipal", available: false },
    { name: "Dr. Thiago Cardoso", specialty: "Oftalmologia", unit: "Centro de Atendimento", available: true },
    { name: "Dra. Natália Martins", specialty: "Otorrinolaringologia", unit: "Centro de Atendimento", available: true },
    { name: "Dr. Ricardo Lopes", specialty: "Urologia", unit: "Hospital Municipal", available: true },
    { name: "Dra. Daniela Castro", specialty: "Reumatologia", unit: "Hospital Municipal", available: false },
    { name: "Dr. Bruno Vieira", specialty: "Infectologia", unit: "Hospital Municipal", available: true },
    { name: "Dra. Sônia Pereira", specialty: "Geriatria", unit: "UBS Jardim Saúde", available: true },
    { name: "Dra. Letícia Azevedo", specialty: "Nutrição", unit: "UBS Central", available: true },
    { name: "Dr. Vinícius Gomes", specialty: "Fisioterapia", unit: "Centro de Atendimento", available: true },
    { name: "Dra. Gabriela Pinto", specialty: "Psicologia", unit: "UBS Jardim Saúde", available: true },
    { name: "Dr. Henrique Batista", specialty: "Odontologia", unit: "UBS Central", available: true },
    { name: "Dra. Michele Duarte", specialty: "Enfermagem", unit: "UBS Jardim Saúde", available: true }
].map((person, index) => ({
    ...person,
    id: index + 1,
    days: [1, 2, 3, 4, 5],
    times: ["08:00", "09:00", "10:00", "13:00", "14:00", "15:00"]
}));

function renderProfessionals() {
    const container = $("professionals");
    if (!container) return;

    container.innerHTML = professionals.map(person => `
        <article class="professional-card">
            <span>👩‍⚕️</span>
            <h3>${escapeHTML(person.name)}</h3>
            <p>${escapeHTML(person.specialty)}</p>
            <p>🏥 ${escapeHTML(person.unit)}</p>
            <p class="${person.available ? "green" : "red"}">
                ${person.available ? "● Disponível" : "● Indisponível"}
            </p>
        </article>
    `).join("");
}

/* =========================
   AGENDA DE CONSULTAS
========================= */

const APPOINTMENT_STORAGE_KEY = "vivasus_appointments";

function getAppointments() {
    try {
        return JSON.parse(
            localStorage.getItem(APPOINTMENT_STORAGE_KEY)
        ) || [];
    } catch (error) {
        console.error("Erro ao carregar agendamentos:", error);
        return [];
    }
}

function saveAppointments(appointments) {
    try {
        localStorage.setItem(
            APPOINTMENT_STORAGE_KEY,
            JSON.stringify(appointments)
        );

        return true;
    } catch (error) {
        console.error("Erro ao salvar agendamento:", error);
        return false;
    }
}

function getLocalDateString(date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
}

function formatAppointmentDate(dateString) {
    const [year, month, day] = dateString.split("-").map(Number);

    return new Date(year, month - 1, day).toLocaleDateString("pt-BR", {
        weekday: "long",
        day: "2-digit",
        month: "long",
        year: "numeric"
    });
}

function isAppointmentTimePast(dateString, time) {
    const [year, month, day] = dateString.split("-").map(Number);
    const [hour, minute] = time.split(":").map(Number);

    const appointmentDate = new Date(
        year,
        month - 1,
        day,
        hour,
        minute
    );

    return appointmentDate <= new Date();
}

function getSelectedProfessional() {
    const id = Number($("professionalSelect").value);

    return professionals.find(person =>
        person.id === id && person.available
    );
}

function fillProfessionalSelect() {
    const select = $("professionalSelect");
    const specialty = $("specialty").value;

    select.innerHTML = `
        <option value="">Selecione um profissional</option>
    `;

    const filteredProfessionals = professionals.filter(person =>
        person.specialty === specialty && person.available
    );

    filteredProfessionals.forEach(person => {
        const option = document.createElement("option");

        option.value = person.id;
        option.textContent = `${person.name} — ${person.unit}`;

        select.appendChild(option);
    });

    if (filteredProfessionals.length === 0) {
        select.innerHTML = `
            <option value="">Nenhum profissional disponível</option>
        `;
    }

    $("appointmentDate").innerHTML = `
        <option value="">Selecione primeiro um profissional</option>
    `;

    $("appointmentDate").disabled = true;

    $("appointmentTime").innerHTML = `
        <option value="">Selecione primeiro uma data</option>
    `;

    $("appointmentTime").disabled = true;
}

function updateAvailableDates() {
    const professional = getSelectedProfessional();
    const dateSelect = $("appointmentDate");
    const timeSelect = $("appointmentTime");

    dateSelect.innerHTML = "";
    timeSelect.innerHTML = "";

    timeSelect.disabled = true;

    if (!professional) {
        dateSelect.innerHTML = `
            <option value="">Selecione primeiro um profissional</option>
        `;

        dateSelect.disabled = true;

        timeSelect.innerHTML = `
            <option value="">Selecione primeiro uma data</option>
        `;

        return;
    }

    dateSelect.innerHTML = `
        <option value="">Escolha uma data disponível</option>
    `;

    dateSelect.disabled = false;

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const appointments = getAppointments();

    let availableCount = 0;

    for (let i = 0; i < 30; i++) {
        const date = new Date(today);
        date.setDate(today.getDate() + i);

        const weekday = date.getDay();
        const dateString = getLocalDateString(date);

        if (!professional.days.includes(weekday)) {
            continue;
        }

        const hasFreeTime = professional.times.some(time => {
            const alreadyBooked = appointments.some(appointment =>
                appointment.professionalId === professional.id &&
                appointment.date === dateString &&
                appointment.time === time
            );

            const timeHasPassed = isAppointmentTimePast(dateString, time);

            return !alreadyBooked && !timeHasPassed;
        });

        if (!hasFreeTime) {
            continue;
        }

        const option = document.createElement("option");

        option.value = dateString;
        option.textContent = formatAppointmentDate(dateString);

        dateSelect.appendChild(option);

        availableCount++;
    }

    if (availableCount === 0) {
        dateSelect.innerHTML = `
            <option value="">Nenhuma data disponível nos próximos 30 dias</option>
        `;

        dateSelect.disabled = true;
    }
}

function updateAvailableTimes() {
    const professional = getSelectedProfessional();
    const selectedDate = $("appointmentDate").value;
    const timeSelect = $("appointmentTime");

    timeSelect.innerHTML = "";

    if (!professional || !selectedDate) {
        timeSelect.innerHTML = `
            <option value="">Selecione primeiro uma data</option>
        `;

        timeSelect.disabled = true;
        return;
    }

    const appointments = getAppointments();

    const availableTimes = professional.times.filter(time => {
        const alreadyBooked = appointments.some(appointment =>
            appointment.professionalId === professional.id &&
            appointment.date === selectedDate &&
            appointment.time === time
        );

        const timeHasPassed = isAppointmentTimePast(selectedDate, time);

        return !alreadyBooked && !timeHasPassed;
    });

    if (availableTimes.length === 0) {
        timeSelect.innerHTML = `
            <option value="">Não há horários livres nesta data</option>
        `;

        timeSelect.disabled = true;
        return;
    }

    timeSelect.innerHTML = `
        <option value="">Escolha um horário</option>
    `;

    availableTimes.forEach(time => {
        const option = document.createElement("option");

        option.value = time;
        option.textContent = time;

        timeSelect.appendChild(option);
    });

    timeSelect.disabled = false;
}

$("specialty").addEventListener("change", function() {
    fillProfessionalSelect();
});

$("professionalSelect").addEventListener("change", function() {
    updateAvailableDates();
});

$("appointmentDate").addEventListener("change", function() {
    updateAvailableTimes();
});

$("appointmentForm").addEventListener("submit", function(event) {
    event.preventDefault();

    const patient = $("patient").value.trim();
    const specialty = $("specialty").value;
    const professional = getSelectedProfessional();
    const date = $("appointmentDate").value;
    const time = $("appointmentTime").value;

    const message = $("appointmentMsg");

    if (!patient || !professional || !date || !time) {
        message.textContent =
            "Preencha todos os campos e escolha um horário disponível.";

        return;
    }

    const appointments = getAppointments();

    const alreadyBooked = appointments.some(appointment =>
        appointment.professionalId === professional.id &&
        appointment.date === date &&
        appointment.time === time
    );

    if (alreadyBooked || isAppointmentTimePast(date, time)) {
        message.textContent =
            "Esse horário não está mais disponível. Escolha outra opção.";

        updateAvailableDates();
        return;
    }

    const newAppointment = {
        id: Date.now(),
        patient,
        specialty,
        professionalId: professional.id,
        professional: professional.name,
        unit: professional.unit,
        date,
        time,
        createdAt: new Date().toISOString()
    };

    appointments.push(newAppointment);

    if (!saveAppointments(appointments)) {
        message.textContent =
            "Não foi possível registrar o agendamento neste navegador.";

        return;
    }

    message.textContent =
        `Consulta demonstrativa confirmada!

Paciente: ${patient}
Especialidade: ${specialty}
Profissional: ${professional.name}
Unidade: ${professional.unit}
Data: ${formatAppointmentDate(date)}
Horário: ${time}`;

    this.reset();

    fillProfessionalSelect();
});

/* =========================
   MEDICAMENTOS
========================= */

const medicines = [
    {
        name: "Paracetamol",
        quantity: 120,
        unit: "UBS Central",
        description: "Medicamento utilizado para alívio de dor e febre. Seu uso deve seguir orientação profissional."
    },
    {
        name: "Dipirona",
        quantity: 85,
        unit: "UBS Vila Rami",
        description: "Medicamento utilizado para alívio de dor e febre. Consulte um profissional sobre seu uso."
    },
    {
        name: "Losartana",
        quantity: 60,
        unit: "Hospital Municipal",
        description: "Medicamento utilizado no tratamento da pressão arterial, conforme prescrição."
    },
    {
        name: "Ibuprofeno",
        quantity: 0,
        unit: "UBS Jardim do Lago",
        description: "Medicamento com ação anti-inflamatória e analgésica. Seu uso exige orientação adequada."
    },
    {
        name: "Omeprazol",
        quantity: 45,
        unit: "UBS Central",
        description: "Medicamento utilizado em condições relacionadas à acidez do estômago, conforme orientação profissional."
    }
];

/* =========================
   PESQUISA DE MEDICAMENTOS - VIVASUS
========================= */

const MEDICINES_API_URL = "https://medicamentos.api.br/api/v1";

// COLOQUE SUA CHAVE DA API AQUI
const MEDICINES_API_KEY = "9589523de925afcde19287c314432a18";

function showMedicines() {
    $("medicinesModal").classList.add("show");
    $("medicinesModal").setAttribute("aria-hidden", "false");

    $("medicineResults").innerHTML = "";

    $("medicineSearch").focus();
}

function closeMedicines() {
    $("medicinesModal").classList.remove("show");
    $("medicinesModal").setAttribute("aria-hidden", "true");
}

async function searchMedicines(name) {
    const results = $("medicineResults");

    if (name.trim().length < 2) {
        results.textContent =
            "Digite pelo menos duas letras para pesquisar.";
        return;
    }

    if (MEDICINES_API_KEY === "informe sua chave api aqui") {
        results.textContent =
            "Configure a chave de acesso da API para realizar pesquisas.";
        return;
    }

    results.innerHTML = "<p>🔎 Pesquisando medicamentos...</p>";

    try {
        const params = new URLSearchParams({
            nome: name.trim(),
            porPagina: "10"
        });

        const response = await fetch(
            `${MEDICINES_API_URL}/medicamentos?${params}`,
            {
                method: "GET",
                headers: {
                    "X-API-Key": MEDICINES_API_KEY
                }
            }
        );

        if (!response.ok) {
            throw new Error(`Erro na consulta: ${response.status}`);
        }

        const data = await response.json();

        if (!data.resultados || data.resultados.length === 0) {
            results.innerHTML =
                "<p>Nenhum medicamento encontrado. Verifique o nome e tente novamente.</p>";
            return;
        }

        results.innerHTML = `
            <h3>Resultados encontrados: ${data.total}</h3>

            <div class="medicine-results-list">
                ${data.resultados.map(item => `
                    <article class="medicine-result-card">

                        <h3>${escapeHTML(item.nome)}</h3>

                        <p>
                            <strong>Princípio ativo:</strong>
                            ${escapeHTML(item.principioAtivo || "Não informado")}
                        </p>

                        <p>
                            <strong>Fabricante:</strong>
                            ${escapeHTML(item.fabricante || "Não informado")}
                        </p>

                        <p>
                            <strong>Classificação:</strong>
                            ${escapeHTML(item.classificacao || "Não informado")}
                        </p>

                        <button
                            type="button"
                            class="btn medicine-detail-btn"
                            data-registro="${escapeHTML(item.registro)}">
                            Consultar informações
                        </button>

                    </article>
                `).join("")}
            </div>
        `;

    } catch (error) {
        console.error("Erro na pesquisa de medicamentos:", error);

        results.innerHTML = `
            <p>Não foi possível realizar a pesquisa.</p>
            <p>Verifique sua conexão e tente novamente.</p>
        `;
    }
}

// Consultar informações da bula
async function showMedicineDetails(registro) {
    const results = $("medicineResults");

    results.innerHTML = "<p>Carregando informações do medicamento...</p>";

    try {
        const response = await fetch(
            `${MEDICINES_API_URL}/medicamentos/${encodeURIComponent(registro)}/bula`,
            {
                method: "GET",
                headers: {
                    "X-API-Key": MEDICINES_API_KEY
                }
            }
        );

        if (!response.ok) {
            throw new Error(`Erro na consulta da bula: ${response.status}`);
        }

        const data = await response.json();
        const sections = data.secoes || {};

        const officialUrl = data.urlBulaOficial ||
            `https://consultas.anvisa.gov.br/#/bulario/q/?numeroRegistro=${encodeURIComponent(registro)}`;

        const information = [
            {
                title: "Para que serve?",
                content: sections.paraQueServe
            },
            {
                title: "Contraindicações",
                content: sections.contraindicacoes
            },
            {
                title: "Possíveis efeitos colaterais",
                content: sections.efeitosColaterais
            },
            {
                title: "Cuidados e precauções",
                content: sections.precaucoes
            },
            {
                title: "Composição",
                content: sections.composicao
            }
        ];

        results.innerHTML = `
            <div class="medicine-details">

                <h3>Informações do medicamento</h3>

                <p>
                    <strong>Registro ANVISA:</strong>
                    ${escapeHTML(data.registro || registro)}
                </p>

                ${information.map(section => `
                    <div class="medicine-info-item">
                        <h4>${section.title}</h4>
                        <p>
                            ${section.content
                                ? escapeHTML(section.content)
                                : "Informação não disponível nesta bula."}
                        </p>
                    </div>
                `).join("")}

                <p class="medicine-source">
                    Fonte: informações da bula associada ao registro do medicamento.
                </p>

                <a
                    href="${escapeHTML(officialUrl)}"
                    target="_blank"
                    rel="noopener noreferrer">
                    Consultar bula oficial na ANVISA ↗
                </a>

                <button
                    type="button"
                    class="btn"
                    id="backMedicineResults">
                    Voltar aos resultados
                </button>

            </div>
        `;

    } catch (error) {
        console.error("Erro ao consultar bula:", error);

        const officialUrl =
            `https://consultas.anvisa.gov.br/#/bulario/q/?numeroRegistro=${encodeURIComponent(registro)}`;

        results.innerHTML = `
            <div class="medicine-details">
                <h3>Informações indisponíveis</h3>

                <p>
                    Não foi possível carregar a bula pela API.
                    Isso pode acontecer quando o serviço não disponibiliza
                    essa consulta no plano utilizado.
                </p>

                <a href="${officialUrl}"
                   target="_blank"
                   rel="noopener noreferrer">
                    Consultar bula diretamente na ANVISA ↗
                </a>

                <button type="button" class="btn" id="backMedicineResults">
                    Voltar aos resultados
                </button>
            </div>
        `;
    }
}

// Evento de pesquisa
$("medicineSearchForm")?.addEventListener("submit", function(event) {
    event.preventDefault();

    searchMedicines($("medicineSearch").value);
});

// Selecionar medicamento encontrado
$("medicineResults")?.addEventListener("click", function(event) {
    const detailButton = event.target.closest(".medicine-detail-btn");

    if (detailButton) {
        showMedicineDetails(detailButton.dataset.registro);
        return;
    }

    if (event.target.closest("#backMedicineResults")) {
        searchMedicines($("medicineSearch").value);
    }
});
/* =========================
   VACINAÇÃO
========================= */

const vaccines = [
    {
        name: "BCG",
        description: "Ajuda a proteger contra formas graves de tuberculose, especialmente na infância."
    },
    {
        name: "Hepatite B",
        description: "Protege contra a infecção pelo vírus da hepatite B."
    },
    {
        name: "Tríplice viral",
        description: "Protege contra sarampo, caxumba e rubéola."
    },
    {
        name: "Influenza",
        description: "Ajuda a proteger contra formas graves da gripe e suas complicações."
    },
    {
        name: "Febre amarela",
        description: "É indicada conforme as recomendações de vacinação e as características de cada pessoa."
    },
    {
        name: "HPV",
        description: "Ajuda a prevenir infecções por tipos de papilomavírus humano relacionados a diferentes doenças."
    }
];

function showVaccines() {
    const message = vaccines.map(vaccine =>
        `${vaccine.name}

${vaccine.description}`
    ).join("\n\n------------------------------\n\n");

    info(
        "Informações sobre vacinação",
        `${message}

COMO CONSULTAR SUA VACINAÇÃO?

• Procure uma Unidade Básica de Saúde (UBS).
• Leve sua caderneta de vacinação, se tiver.
• Pergunte sobre as vacinas indicadas para sua idade e situação de saúde.
• Confirme os horários e a disponibilidade diretamente na unidade.

Atenção: o calendário e as recomendações podem variar conforme a idade, histórico vacinal e orientações dos profissionais de saúde.`
    );
}

/* =========================
   PREVENÇÃO DE DOENÇAS
========================= */

const preventionTips = [
    {
        title: "Prevenção da dengue",
        description: "Evite água parada em recipientes, mantenha caixas-d'água fechadas e cuide de vasos e pneus que possam acumular água."
    },
    {
        title: "Higiene das mãos",
        description: "Lave as mãos com água e sabão, especialmente antes das refeições, após usar o banheiro e ao chegar da rua."
    },
    {
        title: "Vacinação em dia",
        description: "A vacinação ajuda a prevenir doenças e reduzir o risco de complicações. Mantenha sua caderneta atualizada."
    },
    {
        title: "Consultas preventivas",
        description: "Procure os serviços de saúde para avaliações e orientações de acordo com suas necessidades."
    },
    {
        title: "Cuidados com alimentos",
        description: "Higienize frutas e verduras, mantenha os alimentos bem armazenados e utilize água própria para consumo."
    },
    {
        title: "Proteção respiratória",
        description: "Mantenha ambientes ventilados e adote cuidados de higiene ao tossir ou espirrar."
    }
];

function showPrevention() {
    const message = preventionTips.map((tip, index) =>
        `${index + 1}. ${tip.title}

${tip.description}`
    ).join("\n\n------------------------------\n\n");

    info(
        "Prevenção de doenças",
        `${message}

A prevenção é uma forma importante de proteger a saúde individual e coletiva. Em caso de sintomas ou dúvidas, procure orientação em uma unidade de saúde.`
    );
}

/* =========================
   HÁBITOS SAUDÁVEIS
========================= */

const healthyHabits = [
    {
        title: "Alimentação equilibrada",
        description: "Procure variar os alimentos e incluir frutas, verduras, legumes, feijão e outros alimentos nutritivos na rotina."
    },
    {
        title: "Hidratação",
        description: "Beba água ao longo do dia. A quantidade necessária pode variar conforme a idade, atividade e condições de saúde."
    },
    {
        title: "Movimento e atividade física",
        description: "Pratique atividades adequadas à sua rotina e às suas condições, como caminhadas, dança, brincadeiras ou esportes."
    },
    {
        title: "Sono e descanso",
        description: "Mantenha horários regulares para dormir e procure ter um ambiente tranquilo e confortável para descansar."
    },
    {
        title: "Saúde emocional",
        description: "Reserve momentos para lazer, convivência e descanso. Conversar com pessoas de confiança também pode ajudar."
    },
    {
        title: "Acompanhamento de saúde",
        description: "Realize consultas e exames quando recomendados por profissionais e mantenha sua vacinação atualizada."
    }
];

function showHealthyHabits() {
    const message = healthyHabits.map((habit, index) =>
        `${index + 1}. ${habit.title}

${habit.description}`
    ).join("\n\n------------------------------\n\n");

    info(
        "Hábitos saudáveis",
        `${message}

Pequenas atitudes incorporadas à rotina podem contribuir para o bem-estar. Escolha hábitos possíveis para sua realidade e procure orientação profissional quando necessário.`
    );
}

/* =========================
   CUIDADORES
========================= */

const caregivers = [
    {
        name: "Maria Oliveira",
        specialty: "Cuidadora de idosos",
        experience: "5 anos de experiência"
    },
    {
        name: "João Ferreira",
        specialty: "Cuidador domiciliar",
        experience: "3 anos de experiência"
    },
    {
        name: "Carla Mendes",
        specialty: "Acompanhamento de pacientes",
        experience: "4 anos de experiência"
    }
];

function renderCaregivers() {
    $("caregivers").innerHTML = caregivers.map((person, index) => `
        <article class="care-card">
            <span>🤝</span>
            <h3>${escapeHTML(person.name)}</h3>
            <p>${escapeHTML(person.specialty)}</p>
            <small>${escapeHTML(person.experience)}</small>
            <button type="button" onclick="showCaregiver(${index})">
                Ver informações
            </button>
        </article>
    `).join("");
}

function showCaregiver(index) {
    const person = caregivers[index];
    if (!person) return;

    info(
        "Informações do cuidador",
        `${person.name}
${person.specialty}
${person.experience}`
    );
}

/* ABRIR E FECHAR CADASTRO DE CUIDADOR */

const openCareRegisterBtn = $("openCareRegisterBtn");
const caregiverRegisterForm = $("caregiverRegisterForm");

if (openCareRegisterBtn && caregiverRegisterForm) {
    openCareRegisterBtn.addEventListener("click", () => {
        caregiverRegisterForm.hidden = !caregiverRegisterForm.hidden;

        openCareRegisterBtn.textContent =
            caregiverRegisterForm.hidden
                ? "Quero me cadastrar"
                : "Fechar cadastro";
    });
}

/* =========================
   MODO DE ACESSIBILIDADE
========================= */

$("easyBtn").addEventListener("click", function() {
    document.body.classList.toggle("easy-mode");

    this.textContent =
        document.body.classList.contains("easy-mode") ? "A-" : "A+";
});

/* =========================
   LOGIN E CADASTRO VIVASUS
   DEMONSTRAÇÃO
========================= */

const authModal = $("authModal");
const authMessage = $("authMessage");

function getCurrentUser() {
    try {
        return JSON.parse(sessionStorage.getItem("vivasusUser")) || null;
    } catch (error) {
        return null;
    }
}

function openAuth() {
    authModal.classList.add("show");
    authModal.setAttribute("aria-hidden", "false");
    authMessage.textContent = "";
}

function closeAuth() {
    authModal.classList.remove("show");
    authModal.setAttribute("aria-hidden", "true");
}

$("loginBtn").addEventListener("click", function() {
    if (sessionStorage.getItem("vivasusUser")) {
        sessionStorage.removeItem("vivasusUser");

        $("loginBtn").textContent = "Entrar";

        renderPatientData();
        renderPatientRecords();

        info("VIVASUS", "Você saiu da sua conta.");
    } else {
        openAuth();
    }
});

$("closeAuthBtn").addEventListener("click", closeAuth);

$("showLoginBtn").addEventListener("click", function() {
    $("loginForm").hidden = false;
    $("registerForm").hidden = true;

    $("showLoginBtn").classList.add("active");
    $("showRegisterBtn").classList.remove("active");

    authMessage.textContent = "";
});

$("showRegisterBtn").addEventListener("click", function() {
    $("loginForm").hidden = true;
    $("registerForm").hidden = false;

    $("showRegisterBtn").classList.add("active");
    $("showLoginBtn").classList.remove("active");

    authMessage.textContent = "";
});

/* CRIAR CONTA */

$("registerForm").addEventListener("submit", async function(event) {
    event.preventDefault();

    const name = $("registerName").value.trim();
    const email = $("registerEmail").value.trim().toLowerCase();
    const password = $("registerPassword").value;

    if (!crypto.subtle) {
        authMessage.textContent =
            "Abra o projeto em localhost ou HTTPS para utilizar o cadastro demonstrativo.";
        authMessage.classList.add("error");
        return;
    }

    const accounts = JSON.parse(
        localStorage.getItem("vivasusAccounts") || "[]"
    );

    if (accounts.some(account => account.email === email)) {
        authMessage.textContent = "Este e-mail já possui cadastro.";
        authMessage.classList.add("error");
        return;
    }

    const encodedPassword = new TextEncoder().encode(password);

    const hashBuffer = await crypto.subtle.digest(
        "SHA-256",
        encodedPassword
    );

    const passwordHash = Array.from(new Uint8Array(hashBuffer))
        .map(byte => byte.toString(16).padStart(2, "0"))
        .join("");

    accounts.push({
        name: name,
        email: email,
        passwordHash: passwordHash
    });

    localStorage.setItem(
        "vivasusAccounts",
        JSON.stringify(accounts)
    );

    authMessage.classList.remove("error");
    authMessage.textContent = "Cadastro realizado! Agora entre na sua conta.";

    $("registerForm").reset();

    $("showLoginBtn").click();
    $("loginEmail").value = email;
});

/* ENTRAR NA CONTA */

$("loginForm").addEventListener("submit", async function(event) {
    event.preventDefault();

    const email = $("loginEmail").value.trim().toLowerCase();
    const password = $("loginPassword").value;

    if (!crypto.subtle) {
        authMessage.textContent =
            "Abra o projeto em localhost ou HTTPS para utilizar o login demonstrativo.";
        authMessage.classList.add("error");
        return;
    }

    const accounts = JSON.parse(
        localStorage.getItem("vivasusAccounts") || "[]"
    );

    const encodedPassword = new TextEncoder().encode(password);

    const hashBuffer = await crypto.subtle.digest(
        "SHA-256",
        encodedPassword
    );

    const passwordHash = Array.from(new Uint8Array(hashBuffer))
        .map(byte => byte.toString(16).padStart(2, "0"))
        .join("");

    const account = accounts.find(user =>
        user.email === email &&
        user.passwordHash === passwordHash
    );

    if (!account) {
        authMessage.textContent = "E-mail ou senha incorretos.";
        authMessage.classList.add("error");
        return;
    }

    sessionStorage.setItem("vivasusUser", JSON.stringify({
        name: account.name,
        email: account.email
    }));

    renderPatientData();
renderPatientRecords();

    $("loginBtn").textContent = "Sair";

    authMessage.classList.remove("error");
    authMessage.textContent = "Login realizado com sucesso!";

    setTimeout(() => {
        closeAuth();
        $("loginForm").reset();
        info("Bem-vindo ao VIVASUS", "Olá, " + account.name + "! Você entrou na sua conta.");
    }, 500);
});

/* RESTAURAR SESSÃO */

if (sessionStorage.getItem("vivasusUser")) {
    $("loginBtn").textContent = "Sair";
}

/* =========================
   ATENDIMENTO DOMICILIAR
========================= */

const HOME_CARE_STORAGE_KEY = "vivasus_home_care_requests";

function getHomeCareRequests() {
    try {
        const saved = localStorage.getItem(HOME_CARE_STORAGE_KEY);
        return saved ? JSON.parse(saved) : [];
    } catch (error) {
        console.error("Erro ao ler solicitações:", error);
        return [];
    }
}

function saveHomeCareRequests(requests) {
    try {
        localStorage.setItem(
            HOME_CARE_STORAGE_KEY,
            JSON.stringify(requests)
        );
        return true;
    } catch (error) {
        console.error("Erro ao salvar solicitações:", error);
        return false;
    }
}

function generateProtocol() {
    const randomNumber = Math.floor(100000 + Math.random() * 900000);
    return `VS-${randomNumber}`;
}

function formatDate(dateValue) {
    return new Date(dateValue).toLocaleString("pt-BR");
}

/* CRIAR SOLICITAÇÃO */

$("homeCareForm").addEventListener("submit", function(event) {
    event.preventDefault();

    const name = $("homeCareName").value.trim();
const address = $("homeCareAddress").value.trim();
const number = $("homeCareNumber").value.trim();
const complement = $("homeCareComplement").value.trim();
const phone = $("homeCarePhone").value.trim();
const reason = $("homeCareReason").value.trim();

    if (!name || !address || !number || !phone || !reason) {
    $("homeCareMessage").textContent =
        "Preencha todos os campos para continuar.";
    return;
}

    const requests = getHomeCareRequests();

    let protocol = generateProtocol();

    while (requests.some(request => request.protocol === protocol)) {
        protocol = generateProtocol();
    }

    const now = new Date().toISOString();

   const newRequest = {
    protocol,
    name,
    address,
    number,
    complement,
    phone,
    reason,
    status: "Solicitado",
    createdAt: now,
    updatedAt: now
};

    requests.push(newRequest);

    if (!saveHomeCareRequests(requests)) {
        $("homeCareMessage").textContent =
            "Não foi possível salvar. Verifique as configurações do navegador.";
        return;
    }

    $("homeCareMessage").innerHTML = `
        Solicitação registrada neste navegador!<br>
        Seu protocolo é:
        <strong>${escapeHTML(protocol)}</strong><br>
        Guarde esse número para acompanhar o pedido.
    `;

    $("trackingProtocol").value = protocol;

    this.reset();

    renderAdminHomeCareRequests();
});

/* CONSULTAR SOLICITAÇÃO */

$("trackHomeCareForm").addEventListener("submit", function(event) {
    event.preventDefault();

    const protocol = $("trackingProtocol").value.trim().toUpperCase();
    const requests = getHomeCareRequests();

    const request = requests.find(item =>
        item.protocol.toUpperCase() === protocol
    );

    const result = $("trackingResult");

    if (!request) {
        result.innerHTML = `
            <div class="tracking-result-card">
                <strong>Protocolo não encontrado.</strong>
                <p>Confira o número digitado e tente novamente neste navegador.</p>
            </div>
        `;
        return;
    }

    const statusClass = {
        "Solicitado": "solicitado",
        "Em análise": "analise",
        "Aprovado": "aprovado",
        "Concluído": "concluido"
    }[request.status] || "";

    result.innerHTML = `
        <div class="tracking-result-card">
            <h3>Solicitação encontrada</h3>
            <p><strong>Protocolo:</strong> ${escapeHTML(request.protocol)}</p>
            <p><strong>Paciente:</strong> ${escapeHTML(request.name)}</p>
            <p><strong>Data do pedido:</strong> ${formatDate(request.createdAt)}</p>
            <p><strong>Status:</strong>
                <span class="status ${statusClass}">
                    ${escapeHTML(request.status)}
                </span>
            </p>
            <p><strong>Última atualização:</strong> ${formatDate(request.updatedAt)}</p>
            <p><strong>Observação:</strong> ${getStatusMessage(request.status)}</p>
        </div>
    `;
});

function getStatusMessage(status) {
    const messages = {
        "Solicitado": "O pedido foi registrado e aguarda análise.",
        "Em análise": "A solicitação está sendo avaliada pela equipe.",
        "Aprovado": "A solicitação foi aprovada no sistema demonstrativo. Consulte a equipe responsável para informações de agendamento.",
        "Concluído": "O atendimento foi marcado como concluído no sistema demonstrativo."
    };

    return messages[status] || "Consulte a equipe responsável para mais informações.";
}

/* =========================
   MEU SUS - DADOS DO PACIENTE
========================= */

const PATIENT_STORAGE_KEY = "vivasus_patient_data";
const RECORDS_STORAGE_KEY = "vivasus_patient_records";

function getPatientStorageKey() {
    const user = getCurrentUser();
    return user ? "vivasus_patient_" + encodeURIComponent(user.email) : null;
}

function getRecordsStorageKey() {
    const user = getCurrentUser();
    return user ? "vivasus_records_" + encodeURIComponent(user.email) : null;
}

function getPatientData() {
    try {
        const key = getPatientStorageKey();
        if (!key) return null;

        return JSON.parse(localStorage.getItem(key)) || null;
    } catch (error) {
        return null;
    }
}

function savePatientData(data) {
    try {
        const key = getPatientStorageKey();
        if (!key) return false;

        localStorage.setItem(key, JSON.stringify(data));
        return true;
    } catch (error) {
        return false;
    }
}

function getPatientRecords() {
    try {
        const key = getRecordsStorageKey();
        if (!key) return [];

        return JSON.parse(localStorage.getItem(key)) || [];
    } catch (error) {
        return [];
    }
}

function savePatientRecords(records) {
    try {
        const key = getRecordsStorageKey();
        if (!key) return false;

        localStorage.setItem(key, JSON.stringify(records));
        return true;
    } catch (error) {
        return false;
    }
}

function getInitials(name) {
    if (!name) return "?";

    return name
        .trim()
        .split(/\s+/)
        .slice(0, 2)
        .map(word => word[0])
        .join("")
        .toUpperCase();
}

function renderPatientData() {
    const user = getCurrentUser();
    const patient = getPatientData();

    if (!user) {
        $("patientDisplayName").textContent = "Faça login";
        $("patientInitials").textContent = "?";
        $("patientCardNumber").textContent = "Não informado";

        $("patientFullName").value = "";
        $("patientBirth").value = "";
        $("patientPhone").value = "";
        $("patientCard").value = "";
        return;
    }

    $("patientDisplayName").textContent = user.name;
    $("patientInitials").textContent = getInitials(user.name);

    $("patientCardNumber").textContent =
        patient?.card || "Não informado";

    $("patientFullName").value = user.name;
    $("patientBirth").value = patient?.birth || "";
    $("patientPhone").value = patient?.phone || "";
    $("patientCard").value = patient?.card || "";
}
/* SALVAR CADASTRO */

$("patientDataForm").addEventListener("submit", function(event) {
    event.preventDefault();

    const user = getCurrentUser();

    if (!user) {
        $("patientDataMessage").textContent =
            "Entre na sua conta para salvar seus dados.";
        return;
    }

    const patient = {
        name: user.name,
        birth: $("patientBirth").value,
        phone: $("patientPhone").value.trim(),
        card: $("patientCard").value.trim()
    };

    if (!savePatientData(patient)) {
        $("patientDataMessage").textContent =
            "Não foi possível salvar os dados neste navegador.";
        return;
    }

    renderPatientData();

    $("patientDataMessage").textContent =
        "Seus dados foram salvos com sucesso!";
});

/* CONSULTAR DADOS DO PACIENTE */

function showPatientData() {
    const patient = getPatientData();

    if (!patient) {
        info(
            "Dados do paciente",
            "Você ainda não cadastrou seus dados. Preencha o formulário na área Meu SUS."
        );
        return;
    }

    info(
        "Dados do paciente",
        `Nome: ${patient.name}
Data de nascimento: ${patient.birth ? new Date(patient.birth + "T00:00:00").toLocaleDateString("pt-BR") : "Não informada"}
Telefone: ${patient.phone || "Não informado"}
Carteirinha demonstrativa: ${patient.card || "Não informada"}`
    );
}

/* CONSULTAR CARTEIRINHA */

function showPatientCard() {
    const patient = getPatientData();

    if (!patient) {
        info(
            "Carteirinha",
            "Cadastre seus dados primeiro para visualizar sua carteirinha demonstrativa."
        );
        return;
    }

    info(
        "Carteirinha digital demonstrativa",
        `VIVASUS

Nome: ${patient.name}
Data de nascimento: ${patient.birth ? new Date(patient.birth + "T00:00:00").toLocaleDateString("pt-BR") : "Não informada"}
Número: ${patient.card || "Não informado"}

Esta carteirinha é apenas uma demonstração acadêmica e não é um documento oficial do SUS.`
    );
}

/* ADICIONAR DOCUMENTOS E INFORMAÇÕES */

function addPatientRecord(category) {
    const patient = getPatientData();

    if (!patient) {
        info(
            "Cadastre seus dados",
            "Para adicionar documentos, primeiro preencha seus dados na área Meu SUS."
        );
        return;
    }

    const title = prompt(
        `Digite o título de ${category.toLowerCase()}:`
    );

    if (!title || !title.trim()) return;

    const description = prompt(
        "Digite uma descrição ou informação:"
    );

    if (!description || !description.trim()) return;

    const records = getPatientRecords();

    records.push({
        id: Date.now(),
        category,
        title: title.trim(),
        description: description.trim(),
        date: new Date().toISOString()
    });

    if (!savePatientRecords(records)) {
        info(
            "Erro",
            "Não foi possível salvar essa informação no navegador."
        );
        return;
    }

    renderPatientRecords();

    info(
        "Informação adicionada",
        `${category} adicionado com sucesso à sua área do paciente.`
    );
}

/* CONSULTAR DOCUMENTOS */

function showPatientRecords(category) {
    const patient = getPatientData();

    if (!patient) {
        info(
            "Área do paciente",
            "Cadastre seus dados primeiro para utilizar esta função."
        );
        return;
    }

    const records = getPatientRecords().filter(
        record => record.category === category
    );

    if (records.length === 0) {
        info(
            category,
            `Você ainda não adicionou informações em ${category.toLowerCase()}.

Utilize o botão "Adicionar informação" na área de documentos do Meu SUS.`
        );
        return;
    }

    const message = records.map(record =>
        `${record.title}
${record.description}
Data: ${new Date(record.date).toLocaleDateString("pt-BR")}`
    ).join("\n\n--------------------\n\n");

    info(`Meus ${category.toLowerCase()}`, message);
}

/* MOSTRAR DOCUMENTOS NA TELA */

function renderPatientRecords() {
    const container = $("patientRecordsList");
    if (!container) return;

    const categories = [
        "Exames",
        "Receitas",
        "Laudos",
        "Histórico"
    ];

    const records = getPatientRecords();

    container.innerHTML = categories.map(category => {
        const categoryRecords = records.filter(
            record => record.category === category
        );

        return `
            <div class="patient-record-item">
                <h4>${category}</h4>
                <p>${categoryRecords.length} informação(ões) cadastrada(s).</p>

                <button type="button"
                    class="btn"
                    onclick="addPatientRecord('${category}')">
                    + Adicionar informação
                </button>

                <button type="button"
                    class="btn"
                    onclick="showPatientRecords('${category}')">
                    Consultar
                </button>
            </div>
        `;
    }).join("");
}

function initializePatientArea() {
    renderPatientData();
    renderPatientRecords();
}

/* =========================
   FEEDBACK
========================= */

let selectedRating = 0;

const starButtons = document.querySelectorAll("#stars button");

starButtons.forEach((button, index) => {
    button.addEventListener("click", function() {
        selectedRating = index + 1;

        starButtons.forEach((star, starIndex) => {
            star.classList.toggle("active", starIndex < selectedRating);
        });
    });
});

$("feedbackBtn").addEventListener("click", function() {
    const comment = $("feedbackText").value.trim();

    if (selectedRating === 0) {
        $("feedbackMsg").textContent = "Selecione uma avaliação.";
        return;
    }

    if (!comment) {
        $("feedbackMsg").textContent = "Escreva um comentário.";
        return;
    }

    $("feedbackMsg").textContent =
        `Obrigado pelo feedback! Sua avaliação foi de ${selectedRating} estrela(s).`;

    $("feedbackText").value = "";
    selectedRating = 0;

    starButtons.forEach(star => star.classList.remove("active"));
});

/* =========================
   TELEFONES IMPORTANTES
========================= */

const importantPhones = [
    { name: "SAMU", description: "Emergências médicas", number: "192" },
    { name: "Polícia Militar", description: "Emergências policiais", number: "190" },
    { name: "Polícia Civil", description: "Atendimento policial", number: "197" },
    { name: "Corpo de Bombeiros", description: "Incêndios e resgates", number: "193" },
    { name: "Defesa Civil", description: "Riscos e desastres", number: "199" },
    { name: "Guarda Municipal", description: "Segurança municipal", number: "153" },
    { name: "Disque Denúncia", description: "Denúncias anônimas", number: "181" },
    { name: "Direitos Humanos", description: "Canal de atendimento", number: "100" },
    { name: "Atendimento ao Munícipe", description: "Prefeitura de Jundiaí", number: "156" },
    { name: "Hospital São Vicente", description: "Atendimento hospitalar", number: "1145838155" },
    { name: "Hospital Universitário", description: "Atendimento hospitalar", number: "1145275700" },
    { name: "Pronto Atendimento Central", description: "Atendimento 24 horas", number: "1145835391" },
    { name: "Pronto Atendimento Hortolândia", description: "Atendimento 24 horas", number: "1145835436" },
    { name: "Pronto Atendimento Retiro", description: "Atendimento das 7h às 19h", number: "1145235218" },
    { name: "Pronto Atendimento Ponte São João", description: "Atendimento das 7h às 19h", number: "1144929048" }
];

function openPhones() {
    $("phonesList").innerHTML = importantPhones.map(phone => `
        <div class="phone-card">
            <div>
                <strong>${escapeHTML(phone.name)}</strong>
                <p>${escapeHTML(phone.description)}</p>
            </div>

            <a class="phone-link" href="tel:${phone.number}">
                📞 ${escapeHTML(phone.number)}
            </a>
        </div>
    `).join("");

    $("phonesModal").classList.add("show");
    $("phonesModal").setAttribute("aria-hidden", "false");
}

function closePhones() {
    $("phonesModal").classList.remove("show");
    $("phonesModal").setAttribute("aria-hidden", "true");
}

$("openPhonesBtn").addEventListener("click", openPhones);
$("closePhonesBtn").addEventListener("click", closePhones);
$("closePhonesFooter").addEventListener("click", closePhones);

$("phonesModal").addEventListener("click", function(event) {
    if (event.target === $("phonesModal")) closePhones();
});

/* =========================
   PRIMEIROS SOCORROS
========================= */

const firstAidTopics = [
    {
        icon: "😵",
        title: "Desmaios",
        description: "Como reconhecer e agir diante de um desmaio.",
        content: `O desmaio é uma perda temporária de consciência.

• Verifique se o ambiente está seguro.
• Confira se a pessoa responde e respira normalmente.
• Se estiver inconsciente, mas respirando normalmente, coloque-a de lado, se não houver suspeita de trauma.
• Não ofereça água, alimentos ou medicamentos enquanto estiver inconsciente.
• Não tente fazê-la levantar rapidamente.

Se a pessoa não recuperar a consciência rapidamente ou não respirar normalmente, ligue 192.`
    },
    {
        icon: "🫁",
        title: "Engasgos",
        description: "Reconheça sinais de engasgo e peça ajuda.",
        content: `O engasgo pode dificultar ou impedir a passagem de ar.

• Observe se a pessoa consegue falar, tossir e respirar.
• Se a tosse for eficaz, incentive a pessoa a continuar tossindo.
• Se houver obstrução grave, peça ajuda imediatamente e ligue 192.
• Siga as orientações do atendente de emergência.
• Não ofereça água ou alimentos durante o engasgo.

As técnicas de desengasgo variam conforme idade e situação. O ideal é receber treinamento prático em primeiros socorros.`
    },
    {
        icon: "🩸",
        title: "Sangramentos",
        description: "Cuidados iniciais em casos de sangramento.",
        content: `Sangramentos podem ser leves ou representar uma emergência.

• Mantenha a calma e proteja-se do contato direto com o sangue.
• Se for seguro, utilize luvas ou uma barreira de proteção.
• Em sangramentos externos, faça pressão direta com um pano limpo ou gaze.
• Não retire objetos que estejam presos na ferida.
• Se o sangramento for intenso ou não parar, ligue 192.

Procure atendimento profissional para avaliar a lesão.`
    },
    {
        icon: "🔥",
        title: "Queimaduras",
        description: "Saiba quais cuidados iniciais são importantes.",
        content: `Queimaduras podem acontecer por calor, líquidos quentes, produtos químicos ou eletricidade.

• Afaste a pessoa da fonte de calor, se for seguro.
• Em queimaduras térmicas, resfrie a região com água corrente fresca.
• Não aplique gelo, pasta de dente, manteiga ou receitas caseiras.
• Não estoure bolhas.
• Procure atendimento em queimaduras extensas, profundas ou em regiões sensíveis.

Em situações graves, ligue 192 ou 193, conforme a ocorrência.`
    },
    {
        icon: "🦴",
        title: "Fraturas",
        description: "Como agir diante de uma possível fratura.",
        content: `Uma fratura é a quebra de um osso e pode causar dor, inchaço e dificuldade de movimentação.

• Evite movimentar a região lesionada.
• Não tente colocar o osso no lugar.
• Não tente endireitar a região.
• Mantenha a pessoa confortável e aguarde ajuda.
• Em lesões graves, acidentes ou suspeita de fratura na coluna, ligue 192.

A avaliação médica é importante para identificar a lesão e indicar o tratamento.`
    },
    {
        icon: "☎️",
        title: "Quando chamar o SAMU",
        description: "Identifique situações que precisam de atendimento urgente.",
        content: `O SAMU atende situações de urgência e emergência.

Ligue 192 em situações como:
• Pessoa inconsciente.
• Dificuldade intensa para respirar.
• Dor forte no peito.
• Suspeita de AVC.
• Convulsão prolongada ou repetida.
• Acidentes graves.
• Sangramento intenso.

Ao ligar, informe o endereço, explique o que aconteceu e siga as orientações do atendente. A ligação é gratuita.`
    }
];

function openFirstAid() {
    $("firstAidGrid").innerHTML = firstAidTopics.map((topic, index) => `
        <button type="button" class="first-aid-card" data-topic="${index}">
            <span>${topic.icon}</span>
            <strong>${escapeHTML(topic.title)}</strong>
            <small>${escapeHTML(topic.description)}</small>
        </button>
    `).join("");

    $("firstAidGrid").hidden = false;
    $("firstAidContent").hidden = true;

    $("firstAidModal").classList.add("show");
    $("firstAidModal").setAttribute("aria-hidden", "false");
}

function showFirstAidTopic(index) {
    const topic = firstAidTopics[index];
    if (!topic) return;

    $("firstAidContentTitle").textContent = topic.title;
    $("firstAidContentText").textContent = topic.content;

    $("firstAidGrid").hidden = true;
    $("firstAidContent").hidden = false;
}

function backToFirstAidTopics() {
    $("firstAidContent").hidden = true;
    $("firstAidGrid").hidden = false;
}

function closeFirstAid() {
    $("firstAidModal").classList.remove("show");
    $("firstAidModal").setAttribute("aria-hidden", "true");
}

$("openFirstAidBtn").addEventListener("click", openFirstAid);

$("firstAidGrid").addEventListener("click", function(event) {
    const card = event.target.closest("[data-topic]");

    if (card) {
        showFirstAidTopic(Number(card.dataset.topic));
    }
});

$("backFirstAidBtn").addEventListener("click", backToFirstAidTopics);
$("closeFirstAidBtn").addEventListener("click", closeFirstAid);
$("closeFirstAidFooter").addEventListener("click", closeFirstAid);

$("firstAidModal").addEventListener("click", function(event) {
    if (event.target === $("firstAidModal")) closeFirstAid();
});

/* =========================
   VÍDEOS EDUCATIVOS
========================= */

const videos = [
    {
        id: "fYZpdFpF_bQ",
        title: "Desmaio: como prestar primeiros socorros",
        description: "Orientações educativas sobre como agir diante de um desmaio."
    },
    {
        id: "PDemedkFSPo",
        title: "Parada cardíaca em adultos: o que fazer?",
        description: "Aprenda sobre o atendimento inicial em uma emergência cardíaca."
    },
    {
        id: "uImVd4rBlPA",
        title: "Engasgo: o que fazer em diferentes situações",
        description: "Conteúdo educativo sobre engasgos e primeiros socorros."
    },
    {
        id: "pn_oKccTlvc",
        title: "Como parar um sangramento",
        description: "Orientações sobre os cuidados iniciais em casos de sangramento."
    },
    {
        id: "gqgguKRpbQQ",
        title: "Técnicas de controle de hemorragias externas",
        description: "Aprenda sobre cuidados iniciais em situações de hemorragia."
    },
    {
        id: "4uxn36IGCBQ",
        title: "Tipos de fratura",
        description: "Conheça os diferentes tipos de fraturas."
    },
    {
        id: "T1admQD8ZII",
        title: "Primeiros socorros",
        description: "Conteúdo educativo sobre cuidados em situações de emergência."
    }
];

function openVideos() {
    const grid = $("videosGrid");

    grid.innerHTML = videos.map(video => `
        <article class="video-card">
            <button
                type="button"
                class="video-thumbnail"
                data-video-id="${video.id}"
                aria-label="Assistir: ${escapeHTML(video.title)}"
            >
                <img
                    src="https://i.ytimg.com/vi/${video.id}/hqdefault.jpg"
                    alt="Miniatura do vídeo: ${escapeHTML(video.title)}"
                    loading="lazy"
                >
                <span class="video-play-icon">▶</span>
            </button>

            <div class="video-info">
                <h3>${escapeHTML(video.title)}</h3>
                <p>${escapeHTML(video.description)}</p>
            </div>

            <div class="video-container" id="player-${video.id}" hidden></div>
        </article>
    `).join("");

    $("videosModal").classList.add("show");
    $("videosModal").setAttribute("aria-hidden", "false");
}

function playEducationalVideo(videoId) {
    const video = videos.find(item => item.id === videoId);
    if (!video) return;

    const player = $(`player-${videoId}`);
    if (!player) return;

    // Fecha outros vídeos que estejam sendo reproduzidos.
    document.querySelectorAll("#videosGrid .video-container").forEach(container => {
        container.innerHTML = "";
        container.hidden = true;
    });

    document.querySelectorAll("#videosGrid .video-thumbnail").forEach(button => {
        button.hidden = false;
    });

    // Mostra o vídeo selecionado.
    const thumbnail = document.querySelector(
        `.video-thumbnail[data-video-id="${videoId}"]`
    );

    if (thumbnail) thumbnail.hidden = true;

    player.hidden = false;

    const iframe = document.createElement("iframe");

    iframe.src = `https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0`;
    iframe.title = video.title;
    iframe.loading = "lazy";
    iframe.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
    
    iframe.allowFullscreen = true;

    player.appendChild(iframe);
}

function closeVideos() {
    $("videosModal").classList.remove("show");
    $("videosModal").setAttribute("aria-hidden", "true");

    // Remove os players para interromper a reprodução.
    $("videosGrid").innerHTML = "";
}

$("openVideosBtn").addEventListener("click", openVideos);
console.log("Botão de vídeos conectado!");

$("closeVideosBtn").addEventListener("click", closeVideos);

// Clique nas miniaturas para reproduzir.
$("videosGrid").addEventListener("click", function(event) {
    const thumbnail = event.target.closest(".video-thumbnail");

    if (!thumbnail) return;

    playEducationalVideo(thumbnail.dataset.videoId);
});

$("videosModal").addEventListener("click", function(event) {

    if (event.target === $("videosModal")) {
        closeVideos();
    }
});

/* =========================
   INICIALIZAÇÃO
========================= */

function initializeVivaSUS() {
    renderUnits();
    renderProfessionals();
    fillProfessionalSelect();
    renderCaregivers();
    fillAdminUnits();
    initializePatientArea();

    console.log("VivaSUS carregado com sucesso!");
}

initializeVivaSUS();
/* =========================
   AVISO DE PRIVACIDADE - LGPD
========================= */

const privacyNotice = document.getElementById("privacyNotice");
const closePrivacyNoticeBtn = document.getElementById("closePrivacyNoticeBtn");

function openPrivacyNotice() {
    if (!privacyNotice) return;

    privacyNotice.classList.add("show");
    privacyNotice.setAttribute("aria-hidden", "false");
}

function closePrivacyNotice() {
    if (!privacyNotice) return;

    privacyNotice.classList.remove("show");
    privacyNotice.setAttribute("aria-hidden", "true");
}

if (!localStorage.getItem("vivasus_privacy_notice_seen")) {
    openPrivacyNotice();
}

if (closePrivacyNoticeBtn) {
    closePrivacyNoticeBtn.addEventListener("click", () => {
        localStorage.setItem("vivasus_privacy_notice_seen", "true");
        closePrivacyNotice();
    });
}
/* =========================
   POLÍTICA DE PRIVACIDADE
========================= */

const privacyPolicyModal = document.getElementById("privacyPolicyModal");
const privacyPolicyBtn = document.getElementById("privacyPolicyBtn");
const closePrivacyPolicyBtn = document.getElementById("closePrivacyPolicyBtn");

if (privacyPolicyBtn) {
    privacyPolicyBtn.addEventListener("click", () => {
        if (privacyPolicyModal) {
            privacyPolicyModal.classList.add("show");
            privacyPolicyModal.setAttribute("aria-hidden", "false");
        }
    });
}

if (closePrivacyPolicyBtn) {
    closePrivacyPolicyBtn.addEventListener("click", () => {
        if (privacyPolicyModal) {
            privacyPolicyModal.classList.remove("show");
            privacyPolicyModal.setAttribute("aria-hidden", "true");
        }
    });
}
/* =========================
   EXCLUSÃO DE DADOS - LGPD
========================= */

const deleteMyDataBtn = document.getElementById("deleteMyDataBtn");

if (deleteMyDataBtn) {
    deleteMyDataBtn.addEventListener("click", () => {

        const confirmation = confirm(
            "Tem certeza de que deseja excluir seus dados demonstrativos deste navegador?\n\nSerão apagados:\n- Dados do paciente\n- Documentos e registros\n- Agendamentos\n- Solicitações domiciliares"
        );

        if (!confirmation) return;

        try {
            localStorage.removeItem("vivasus_patient_data");
            localStorage.removeItem("vivasus_patient_records");
            localStorage.removeItem("vivasus_appointments");
            localStorage.removeItem("vivasus_home_care_requests");
            localStorage.removeItem("vivasus_caregiver_applications");
            // Limpa o formulário e a mensagem dos cuidadores
$("caregiverRegisterForm").reset();
$("caregiverRegisterMessage").textContent = "";
$("caregiverRegisterForm").hidden = true;
$("openCareRegisterBtn").textContent = "Quero me cadastrar";

            // Atualiza a área do paciente
$("patientDataForm").reset();
$("patientDisplayName").textContent = "Nome do paciente";
$("patientInitials").textContent = "?";
$("patientCardNumber").textContent = "Não informado";
$("patientDataMessage").textContent = "";

            $("patientDataMessage").textContent = "";
            renderPatientRecords();

            // Atualiza agendamentos
            $("appointmentForm").reset();
            $("appointmentMsg").textContent = "";
            fillProfessionalSelect();

            // Atualiza solicitações domiciliares
            $("homeCareForm").reset();
            $("homeCareMessage").textContent = "";
            $("trackHomeCareForm").reset();
            $("trackingResult").innerHTML = "";

            $("deleteDataMessage").textContent =
                "Seus dados demonstrativos foram excluídos deste navegador.";

        } catch (error) {
            console.error("Erro ao excluir dados:", error);

            $("deleteDataMessage").textContent =
                "Não foi possível excluir os dados. Tente novamente.";
        }
    });
}
/* =========================
   BOTÃO DE PRIVACIDADE DO RODAPÉ
========================= */

const footerPrivacyBtn = document.getElementById("footerPrivacyBtn");

if (footerPrivacyBtn) {
    footerPrivacyBtn.addEventListener("click", () => {
        if (privacyPolicyModal) {
            privacyPolicyModal.classList.add("show");
            privacyPolicyModal.setAttribute("aria-hidden", "false");
        }
    });
}
/* =========================
   API VIACEP - VIVASUS
========================= */

const homeCareCep = document.getElementById("homeCareCep");

if (homeCareCep) {
    homeCareCep.addEventListener("blur", async () => {

        const cep = homeCareCep.value.replace(/\D/g, "");

        if (cep.length !== 8) return;

        try {
            const response = await fetch(`https://viacep.com.br/ws/${cep}/json/`);

            if (!response.ok) {
                throw new Error("Erro ao consultar o CEP.");
            }

            const data = await response.json();

            if (data.erro) {
                alert("CEP não encontrado. Confira o número digitado.");
                return;
            }

            const endereco = [
                data.logradouro,
                data.bairro,
                data.localidade,
                data.uf
            ].filter(Boolean).join(", ");

            document.getElementById("homeCareAddress").value = endereco;

        } catch (error) {
            console.error("Erro na API ViaCEP:", error);
            alert("Não foi possível consultar o CEP. Tente novamente.");
        }
    });
}
/* ENVIO DO CADASTRO DE CUIDADOR */

if (caregiverRegisterForm) {
    caregiverRegisterForm.addEventListener("submit", (event) => {
        event.preventDefault();

        const application = {
            name: $("caregiverName").value.trim(),
            specialty: $("caregiverSpecialty").value,
            experience: $("caregiverExperience").value.trim(),
            contact: $("caregiverContact").value.trim(),
            availability: $("caregiverAvailability").value.trim(),
            description: $("caregiverDescription").value.trim(),
            status: "Pendente de análise"
        };

        try {
            const saved = JSON.parse(
                localStorage.getItem("vivasus_caregiver_applications") || "[]"
            );

            saved.push(application);

            localStorage.setItem(
                "vivasus_caregiver_applications",
                JSON.stringify(saved)
            );

            $("caregiverRegisterMessage").textContent =
                "Cadastro enviado para análise! (Demonstração)";

            caregiverRegisterForm.reset();

        } catch (error) {
            $("caregiverRegisterMessage").textContent =
                "Não foi possível salvar o cadastro neste navegador.";
        }
    });
}