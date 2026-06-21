/* ==========================================================================
   KOREAN POTTERY RESERVATION PLATFORM - APPLICATION SCRIPT (app.js)
   ========================================================================== */

// --- ERA DATA ARCHIVE ---
const ERA_DATA = {
    "three-kingdoms": {
        eraId: "three-kingdoms",
        tag: "삼국시대 토기",
        badgeClass: "badge-three-kingdoms",
        title: "흙에 새긴 원초적 아름다움",
        subtitle: "토기 (土器) — 기원전 57년 ~ 서기 676년",
        description: "삼국시대 토기는 고구려, 백제, 신라, 가야 각국의 독특한 생활 양식과 미감이 투영된 고유한 자산입니다. 모래가 섞인 진흙을 형태를 잡아 약 1,000℃의 온도로 구워내어 단단하고 짙은 회청색을 띠는 것이 특징입니다. 인위적인 유약을 바르지 않아 표면은 거칠지만 투박함 속에서 자연과 우주를 바라보던 우리 조상들의 소박하고 강인한 예술성이 고스란히 묻어납니다.",
        specs: [
            { label: "제작 기법", val: "타날(打捺) 기법 및 환원염 소성" },
            { label: "소성 온도", val: "약 900℃ ~ 1,000℃" },
            { label: "대표 양식", val: "가야 뿔잔, 신라 기마인물형 토기" },
            { label: "역사적 배경", val: "삼국의 독자적 지방 세력 성장과 제의적 매장 문화 반영" }
        ]
    },
    "goryeo": {
        eraId: "goryeo",
        tag: "고려시대 청자",
        badgeClass: "badge-goryeo",
        title: "하늘 아래 최고의 비색",
        subtitle: "청자 (靑瓷) — 서기 918년 ~ 1392년",
        description: "고려청자는 한국 도자 역사에서 조형적, 미학적 절정을 이룬 예술적 극치입니다. 철분이 소량 함유된 유약을 발라 1,200℃ 이상의 고온에서 환원 소성하여 얻어지는 옥빛(비색, 翡色)은 고려청자만의 독창적인 가치입니다. 특히 도자기 몸체에 무늬를 파내어 흑백의 점토를 채워 넣어 굽는 상감(象嵌) 기법은 세계 도자 역사에서 고려가 최초로 고안한 창의적인 기법입니다.",
        image: "assets/goryeo_celadon.png",
        specs: [
            { label: "제작 기법", val: "상감(象嵌) 기법 및 환원염 번조" },
            { label: "소성 온도", val: "약 1,200℃ ~ 1,250℃" },
            { label: "대표 양식", val: "청자 상감운학문 매병, 청자 음각연화문 과형 병" },
            { label: "역사적 배경", val: "불교 문화의 융성, 송나라와의 교류 속 독자적인 귀족 공예 발달" }
        ]
    },
    "joseon": {
        eraId: "joseon",
        tag: "조선시대 백자",
        badgeClass: "badge-joseon",
        title: "지조와 여백의 순수한 흰빛",
        subtitle: "백자 (白瓷) — 서기 1392년 ~ 1910년",
        description: "조선백자는 고려청자의 화려하고 귀족적인 아름다움에서 벗어나 담백함과 내면적 성찰을 중시했던 조선 성리학적 미학의 정수입니다. 불순물이 없는 순수한 고령토로 성형하여 1,300℃가 넘는 고온에서 구워낸 백자는 맑고 투명한 백색을 자랑합니다. 특히 기교를 걷어내고 자연스러운 둥근 형태가 보름달을 닮은 '달항아리'는 선비들의 지조와 절제, 여백의 미를 상징합니다.",
        specs: [
            { label: "제작 기법", val: "순백토 성형 및 고온 산화/환원 소성" },
            { label: "소성 온도", val: "약 1,300℃ ~ 1,350℃" },
            { label: "대표 양식", val: "백자 달항아리, 백자 청화철화문" },
            { label: "역사적 배경", val: "유교 및 선비 정신 중심의 사회 구현, 사옹원 분원 관요 운영" }
        ]
    }
};

// --- GLOBAL APPLICATION STATE ---
let state = {
    currentUser: null,           // { id: '학번/전화번호', name: '이름', isStudent: true/false }
    currentStep: 1,              // Wizard booking step (1 to 5)
    bookingData: {
        exhibition: "three-kingdoms", // Chosen era
        date: null,                  // Selected date (Date object)
        session: null,               // 'morning' or 'afternoon'
        tickets: {
            general: 1,
            student: 0,
            senior: 0
        }
    },
    calendar: {
        year: 2026,
        month: 5 // June (0-indexed: 5 = June)
    }
};

// --- DOM ELEMENTS CACHE ---
const DOM = {
    // Navigation & Layout
    logoTitle: document.getElementById('logo-title'),
    navArchive: document.getElementById('nav-archive'),
    navBooking: document.getElementById('nav-booking'),
    navMyBookings: document.getElementById('nav-my-bookings'),
    btnHeaderLogin: document.getElementById('btn-header-login'),
    userInfoDisplay: document.getElementById('user-info-display'),
    displayUserName: document.getElementById('display-user-name'),
    btnHeaderLogout: document.getElementById('btn-header-logout'),
    
    // Archive Era Elements
    eraTabs: document.querySelectorAll('.era-tab'),
    timelineNodes: document.querySelectorAll('.node'),
    eraCardDisplay: document.getElementById('era-card-display'),

    // Booking Main Elements
    btnBookingStart: document.getElementById('btn-booking-start'),
    bookingsLoginPrompt: document.getElementById('bookings-login-prompt'),
    btnPromptLogin: document.getElementById('btn-prompt-login'),
    bookingsDashboard: document.getElementById('bookings-dashboard'),
    dashboardUserId: document.getElementById('dashboard-user-id'),
    statTotalCount: document.getElementById('stat-total-count'),
    reservationListContainer: document.getElementById('reservation-list-container'),
    noReservationsMessage: document.getElementById('no-reservations-message'),

    // Modal Wizard Elements
    bookingModal: document.getElementById('booking-modal'),
    btnCloseModal: document.getElementById('btn-close-modal'),
    btnWizardPrev: document.getElementById('btn-wizard-prev'),
    btnWizardNext: document.getElementById('btn-wizard-next'),
    btnWizardConfirm: document.getElementById('btn-wizard-confirm'),
    
    // Step Nodes
    wizardNodes: [
        null,
        document.getElementById('wizard-node-1'),
        document.getElementById('wizard-node-2'),
        document.getElementById('wizard-node-3'),
        document.getElementById('wizard-node-4'),
        document.getElementById('wizard-node-5')
    ],
    wizardLines: [
        null,
        document.getElementById('wizard-line-1'),
        document.getElementById('wizard-line-2'),
        document.getElementById('wizard-line-3'),
        document.getElementById('wizard-line-4')
    ],
    stepContents: [
        null,
        document.getElementById('step-content-1'),
        document.getElementById('step-content-2'),
        document.getElementById('step-content-3'),
        document.getElementById('step-content-4'),
        document.getElementById('step-content-5')
    ],

    // Step 1: Auth Inputs
    inputAuthMethod: document.getElementById('input-auth-method'),
    groupStudentId: document.getElementById('group-student-id'),
    groupPhone: document.getElementById('group-phone'),
    inputStudentId: document.getElementById('input-student-id'),
    inputPhone: document.getElementById('input-phone'),
    inputAuthName: document.getElementById('input-auth-name'),
    
    // Step 2: Exhibition Choices
    exhibitCards: document.querySelectorAll('.exhibition-select-card'),
    
    // Step 3: Calendar & Slots
    calendarDaysGrid: document.getElementById('calendar-days-grid'),
    calendarCurrentMonthYear: document.getElementById('calendar-current-month-year'),
    calendarPrevMonth: document.getElementById('calendar-prev-month'),
    calendarNextMonth: document.getElementById('calendar-next-month'),
    labelSelectedDate: document.getElementById('label-selected-date'),
    timeSlotCards: document.querySelectorAll('.time-slot-card'),
    morningBar: document.getElementById('morning-bar'),
    morningCapacityLabel: document.getElementById('morning-capacity-label'),
    afternoonBar: document.getElementById('afternoon-bar'),
    afternoonCapacityLabel: document.getElementById('afternoon-capacity-label'),

    // Step 4: Quantities
    qtyGeneral: document.getElementById('qty-general'),
    qtyStudent: document.getElementById('qty-student'),
    qtySenior: document.getElementById('qty-senior'),
    badgeStudentAuto: document.getElementById('badge-student-auto'),
    labelTotalPeople: document.getElementById('label-total-people'),
    labelTotalPrice: document.getElementById('label-total-price'),

    // Step 5: Confirmation Values
    confirmValExhibition: document.getElementById('confirm-val-exhibition'),
    confirmValDate: document.getElementById('confirm-val-date'),
    confirmValSession: document.getElementById('confirm-val-session'),
    confirmValUser: document.getElementById('confirm-val-user'),
    confirmValPeople: document.getElementById('confirm-val-people'),
    confirmValPrice: document.getElementById('confirm-val-price'),

    // Toast
    toastMessage: document.getElementById('toast-message'),
    toastText: document.getElementById('toast-text')
};

// --- INITIALIZATION ---
document.addEventListener("DOMContentLoaded", () => {
    initApp();
});

function initApp() {
    // 1. Check Session/Auth State
    checkSavedUserSession();
    
    // 2. Load Default Era Archive (Three Kingdoms)
    renderEraArchive("three-kingdoms");
    
    // 3. Register Event Listeners
    registerEventListeners();
    
    // 4. Initialize Calendar State
    // Set to 2026 June (as per PRD timeline target area / current local year)
    state.calendar.year = 2026;
    state.calendar.month = 5; // June (0-indexed)
    renderCalendar();
}

// --- SESSION & LOCALSTORAGE MANAGEMENT ---
function checkSavedUserSession() {
    try {
        const savedUser = localStorage.getItem("pottery_user");
        if (savedUser) {
            state.currentUser = JSON.parse(savedUser);
            updateUserUI(true);
        } else {
            updateUserUI(false);
        }
    } catch (e) {
        console.error("Failed to parse saved user session:", e);
        state.currentUser = null;
        localStorage.removeItem("pottery_user");
        updateUserUI(false);
    }
}

function saveUserSession(id, name, isStudent) {
    state.currentUser = { id, name, isStudent };
    localStorage.setItem("pottery_user", JSON.stringify(state.currentUser));
    updateUserUI(true);
}

function clearUserSession() {
    state.currentUser = null;
    localStorage.removeItem("pottery_user");
    updateUserUI(false);
    showToast("로그아웃 되었습니다.");
}

function updateUserUI(isLoggedIn) {
    if (isLoggedIn) {
        DOM.btnHeaderLogin.classList.add('hidden');
        DOM.userInfoDisplay.classList.remove('hidden');
        DOM.displayUserName.textContent = `${state.currentUser.name} 님`;
        
        DOM.bookingsLoginPrompt.classList.add('hidden');
        DOM.bookingsDashboard.classList.remove('hidden');
        DOM.dashboardUserId.textContent = `아이디: ${state.currentUser.id}`;
        
        renderReservationsList();
    } else {
        DOM.btnHeaderLogin.classList.remove('hidden');
        DOM.userInfoDisplay.classList.add('hidden');
        
        DOM.bookingsLoginPrompt.classList.remove('hidden');
        DOM.bookingsDashboard.classList.add('hidden');
    }
}

// --- NOTIFICATION TOAST ---
let toastTimeout;
function showToast(message) {
    DOM.toastText.textContent = message;
    DOM.toastMessage.classList.remove('hidden');
    
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
        DOM.toastMessage.classList.add('hidden');
    }, 3000);
}

// --- ERA ARCHIVE DYNAMIC RENDERING (Module 1) ---
function renderEraArchive(eraId) {
    const data = ERA_DATA[eraId];
    if (!data) return;

    // Build Specs HTML
    let specsHtml = "";
    data.specs.forEach((spec, idx) => {
        const isAccented = idx === 0 || idx === 2;
        specsHtml += `
            <div class="spec-item ${isAccented ? 'accented' : ''}">
                <span class="spec-label">${spec.label}</span>
                <span class="spec-val">${spec.val}</span>
            </div>
        `;
    });

    // Build Inner Card structure
    DOM.eraCardDisplay.innerHTML = `
        <div class="era-detail-panel">
            <h3 class="era-detail-title">${data.title}</h3>
            <p class="era-detail-history">시대시기: ${data.subtitle}</p>
            <p class="era-detail-desc">${data.description}</p>
            <div class="era-spec-list">
                ${specsHtml}
            </div>
        </div>
    `;

    // Apply active class to tabs
    DOM.eraTabs.forEach(tab => {
        if (tab.getAttribute('data-era') === eraId) {
            tab.classList.add('active');
        } else {
            tab.classList.remove('active');
        }
    });

    // Apply active class to timeline nodes
    DOM.timelineNodes.forEach(node => {
        if (node.getAttribute('data-node') === eraId) {
            node.classList.add('active');
        } else {
            node.classList.remove('active');
        }
    });
}

// --- RESERVATION WIZARD CONTROLLER (Module 2) ---
function openBookingModal() {
    state.currentStep = 1;
    DOM.bookingModal.classList.remove('hidden');
    
    // If user is already logged in, we skip step 1 or pre-populate it
    if (state.currentUser) {
        DOM.inputAuthName.value = state.currentUser.name;
        if (state.currentUser.isStudent) {
            DOM.inputAuthMethod.value = "student-id";
            DOM.inputStudentId.value = state.currentUser.id;
            DOM.groupStudentId.classList.remove('hidden');
            DOM.groupPhone.classList.add('hidden');
        } else {
            DOM.inputAuthMethod.value = "phone";
            DOM.inputPhone.value = state.currentUser.id;
            DOM.groupStudentId.classList.add('hidden');
            DOM.groupPhone.classList.remove('hidden');
        }
        
        // Go directly to step 2 (exhibition selection)
        goToStep(2);
    } else {
        goToStep(1);
    }
}

function closeBookingModal() {
    DOM.bookingModal.classList.add('hidden');
}

function goToStep(stepNum) {
    if (stepNum < 1 || stepNum > 5) return;
    
    // Hide all step contents
    DOM.stepContents.forEach((c, idx) => {
        if (idx > 0) c.classList.add('hidden');
    });
    
    // Show current step content
    DOM.stepContents[stepNum].classList.remove('hidden');
    state.currentStep = stepNum;

    // Update Wizard Tracker Header
    DOM.wizardNodes.forEach((node, idx) => {
        if (idx === 0) return;
        if (idx < stepNum) {
            node.className = "wizard-step-node completed";
        } else if (idx === stepNum) {
            node.className = "wizard-step-node active";
        } else {
            node.className = "wizard-step-node";
        }
    });
    
    DOM.wizardLines.forEach((line, idx) => {
        if (idx === 0) return;
        if (idx < stepNum) {
            line.classList.add('active');
        } else {
            line.classList.remove('active');
        }
    });

    // Toggle Wizard Navigation buttons in footer
    if (stepNum === 1) {
        DOM.btnWizardPrev.classList.add('hidden');
        DOM.btnWizardNext.classList.remove('hidden');
        DOM.btnWizardConfirm.classList.add('hidden');
    } else if (stepNum === 5) {
        DOM.btnWizardPrev.classList.remove('hidden');
        DOM.btnWizardNext.classList.add('hidden');
        DOM.btnWizardConfirm.classList.remove('hidden');
        populateConfirmationDetails();
    } else {
        DOM.btnWizardPrev.classList.remove('hidden');
        DOM.btnWizardNext.classList.remove('hidden');
        DOM.btnWizardConfirm.classList.add('hidden');
    }

    // Step Specific Initialization
    if (stepNum === 2) {
        selectExhibitionCard(state.bookingData.exhibition);
    } else if (stepNum === 3) {
        updateCalendarDisplay();
    } else if (stepNum === 4) {
        initTicketsStep();
    }
}

function validateAndProceed() {
    if (state.currentStep === 1) {
        // Step 1 validation
        const method = DOM.inputAuthMethod.value;
        const name = DOM.inputAuthName.value.trim();
        let idVal = "";
        let isStudent = false;

        if (method === "student-id") {
            idVal = DOM.inputStudentId.value.trim();
            isStudent = true;
            if (!idVal) {
                showToast("학번을 입력해 주세요.");
                return;
            }
        } else {
            idVal = DOM.inputPhone.value.trim();
            if (!idVal) {
                showToast("연락처를 입력해 주세요.");
                return;
            }
        }

        if (!name) {
            showToast("성명을 입력해 주세요.");
            return;
        }

        // Save session
        saveUserSession(idVal, name, isStudent);
        goToStep(2);
        
    } else if (state.currentStep === 2) {
        // Step 2 validation (must have exhibition chosen)
        if (!state.bookingData.exhibition) {
            showToast("관람하실 전시를 선택해 주세요.");
            return;
        }
        goToStep(3);
        
    } else if (state.currentStep === 3) {
        // Step 3 validation (must select date and session)
        if (!state.bookingData.date) {
            showToast("관람일을 선택해 주세요.");
            return;
        }
        if (!state.bookingData.session) {
            showToast("회차(오전/오후)를 선택해 주세요.");
            return;
        }
        goToStep(4);
        
    } else if (state.currentStep === 4) {
        // Step 4 validation (must select at least 1 ticket, total guests <= 5)
        const totalQty = state.bookingData.tickets.general + state.bookingData.tickets.student + state.bookingData.tickets.senior;
        if (totalQty <= 0) {
            showToast("최소 1명 이상의 관람권을 선택해 주세요.");
            return;
        }
        if (totalQty > 5) {
            showToast("1회 최대 예약 가능 인원은 5명입니다.");
            return;
        }
        goToStep(5);
    }
}

// --- STEP 2: EXHIBITION SELECTION INTERACTION ---
function selectExhibitionCard(exera) {
    state.bookingData.exhibition = exera;
    DOM.exhibitCards.forEach(card => {
        if (card.getAttribute('data-exhibit') === exera) {
            card.classList.add('selected');
        } else {
            card.classList.remove('selected');
        }
    });
}

// --- STEP 3: DYNAMIC CALENDAR & CAPACITY CALCULATION ---
function renderCalendar() {
    const year = state.calendar.year;
    const month = state.calendar.month;
    
    DOM.calendarCurrentMonthYear.textContent = `${year}년 ${month + 1}월`;
    
    // Clear days grid
    DOM.calendarDaysGrid.innerHTML = "";
    
    const firstDayIndex = new Date(year, month, 1).getDay();
    const lastDay = new Date(year, month + 1, 0).getDate();
    
    const prevLastDay = new Date(year, month, 0).getDate();
    
    // Render blank calendar days from prev month
    for (let x = firstDayIndex; x > 0; x--) {
        const dayDiv = document.createElement('div');
        dayDiv.classList.add('calendar-day', 'disabled');
        dayDiv.textContent = prevLastDay - x + 1;
        DOM.calendarDaysGrid.appendChild(dayDiv);
    }
    
    // Current date reference for blocking past days
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    // Render current month days
    for (let i = 1; i <= lastDay; i++) {
        const dayDiv = document.createElement('div');
        dayDiv.classList.add('calendar-day');
        dayDiv.textContent = i;
        
        const dateObj = new Date(year, month, i);
        const dayOfWeek = dateObj.getDay();
        
        // Mark Sunday/Saturday styling
        if (dayOfWeek === 0) dayDiv.classList.add('sunday');
        if (dayOfWeek === 6) dayDiv.classList.add('saturday');
        
        // Check if Monday (museum closed) or date is in the past
        const isMonday = (dayOfWeek === 1);
        const isPast = (dateObj < today);
        
        if (isMonday || isPast) {
            dayDiv.classList.add('disabled');
        } else {
            // Check if selected
            if (state.bookingData.date && 
                state.bookingData.date.getFullYear() === year &&
                state.bookingData.date.getMonth() === month &&
                state.bookingData.date.getDate() === i) {
                dayDiv.classList.add('selected');
            }
            
            // Mark Today
            if (today.getFullYear() === year && today.getMonth() === month && today.getDate() === i) {
                dayDiv.classList.add('today');
            }
            
            // Add click listener
            dayDiv.addEventListener('click', () => selectCalendarDate(dateObj));
        }
        
        DOM.calendarDaysGrid.appendChild(dayDiv);
    }
}

function selectCalendarDate(date) {
    state.bookingData.date = date;
    
    // Redraw calendar for selected status highlight
    renderCalendar();
    
    // Update labels and check slots capacities
    updateCalendarDisplay();
}

function updateCalendarDisplay() {
    if (state.bookingData.date) {
        const date = state.bookingData.date;
        const days = ['일', '월', '화', '수', '목', '금', '토'];
        DOM.labelSelectedDate.textContent = `${date.getFullYear()}년 ${date.getMonth() + 1}월 ${date.getDate()}일 (${days[date.getDay()]})`;
        
        // Enable slots UI
        DOM.timeSlotCards.forEach(card => card.classList.remove('disabled'));
        
        // Calculate capacities based on selected date
        calculateAvailableCapacity(date);
    } else {
        DOM.labelSelectedDate.textContent = "날짜를 선택하세요";
        DOM.timeSlotCards.forEach(card => {
            card.classList.add('disabled');
            card.classList.remove('selected');
        });
        
        // Empty meters
        DOM.morningBar.style.width = '0%';
        DOM.morningCapacityLabel.textContent = "날짜 선택 대기";
        DOM.afternoonBar.style.width = '0%';
        DOM.afternoonCapacityLabel.textContent = "날짜 선택 대기";
    }
}

// Generate realistic simulated booking numbers based on chosen date
function calculateAvailableCapacity(date) {
    const day = date.getDate();
    const month = date.getMonth();
    const year = date.getFullYear();
    
    // Pseudo-random but deterministic capacity to keep it consistent on same dates
    const totalCap = 20;
    
    // Morning booked slots
    const morningBooked = (day * 7 + month * 3 + year) % 18 + 1; // 1 to 18 seats booked
    const morningAvail = totalCap - morningBooked;
    const morningPercent = (morningBooked / totalCap) * 100;
    
    DOM.morningBar.style.width = `${morningPercent}%`;
    DOM.morningCapacityLabel.textContent = `예약 가능 ${morningAvail}석 / 총 ${totalCap}석`;
    
    // Afternoon booked slots
    const afternoonBooked = (day * 13 + month * 7 + year) % 19 + 1; // 1 to 19 seats booked
    const afternoonAvail = totalCap - afternoonBooked;
    const afternoonPercent = (afternoonBooked / totalCap) * 100;
    
    DOM.afternoonBar.style.width = `${afternoonPercent}%`;
    DOM.afternoonCapacityLabel.textContent = `예약 가능 ${afternoonAvail}석 / 총 ${totalCap}석`;
    
    // Store capacity values in attributes for reference
    const morningCard = document.querySelector('[data-slot="morning"]');
    const afternoonCard = document.querySelector('[data-slot="afternoon"]');
    
    morningCard.setAttribute('data-available', morningAvail);
    afternoonCard.setAttribute('data-available', afternoonAvail);
    
    // Disable cards if 0 seats
    if (morningAvail <= 0) morningCard.classList.add('disabled');
    if (afternoonAvail <= 0) afternoonCard.classList.add('disabled');
    
    // Update selected states
    selectTimeSlot(state.bookingData.session);
}

function selectTimeSlot(slot) {
    if (!state.bookingData.date) return;
    
    const card = document.querySelector(`[data-slot="${slot}"]`);
    if (card && card.classList.contains('disabled')) {
        // Can't select disabled slots
        state.bookingData.session = null;
        DOM.timeSlotCards.forEach(c => c.classList.remove('selected'));
        return;
    }
    
    state.bookingData.session = slot;
    DOM.timeSlotCards.forEach(c => {
        if (c.getAttribute('data-slot') === slot) {
            c.classList.add('selected');
        } else {
            c.classList.remove('selected');
        }
    });
}

// --- STEP 4: TICKETS & PRICING ---
function initTicketsStep() {
    // If student ID is verified, auto pre-fill student discount rate
    if (state.currentUser && state.currentUser.isStudent) {
        DOM.badgeStudentAuto.textContent = "학번 할인 자동적용";
        DOM.badgeStudentAuto.style.backgroundColor = "#e0f2f1";
        
        // Auto default to 1 student ticket instead of 1 general if first time entering step
        if (state.bookingData.tickets.general === 1 && state.bookingData.tickets.student === 0 && state.bookingData.tickets.senior === 0) {
            state.bookingData.tickets.general = 0;
            state.bookingData.tickets.student = 1;
        }
    } else {
        DOM.badgeStudentAuto.textContent = "인증 시 적용가능";
        DOM.badgeStudentAuto.style.backgroundColor = "#f4f1eb";
    }

    updateTicketDisplay();
}

function adjustTicketQuantity(ticketType, amount) {
    const curVal = state.bookingData.tickets[ticketType];
    const nextVal = curVal + amount;
    
    // Calculate total quantity across all ticket types
    const totalQty = state.bookingData.tickets.general + state.bookingData.tickets.student + state.bookingData.tickets.senior + amount;
    
    // Guards
    if (nextVal < 0) return;
    if (totalQty > 5) {
        showToast("관람객 예약은 한 번에 최대 5명까지만 가능합니다.");
        return;
    }
    
    state.bookingData.tickets[ticketType] = nextVal;
    updateTicketDisplay();
}

function updateTicketDisplay() {
    DOM.qtyGeneral.textContent = state.bookingData.tickets.general;
    DOM.qtyStudent.textContent = state.bookingData.tickets.student;
    DOM.qtySenior.textContent = state.bookingData.tickets.senior;
    
    const totalPeople = state.bookingData.tickets.general + state.bookingData.tickets.student + state.bookingData.tickets.senior;
    const totalPrice = (state.bookingData.tickets.general * 10000) + (state.bookingData.tickets.student * 5000) + (state.bookingData.tickets.senior * 0);
    
    DOM.labelTotalPeople.textContent = `${totalPeople}명`;
    DOM.labelTotalPrice.textContent = `${totalPrice.toLocaleString()}원`;
}

// --- STEP 5: FINAL CONFIRMATION & SAVE ---
function populateConfirmationDetails() {
    const exhibitName = ERA_DATA[state.bookingData.exhibition].tag;
    DOM.confirmValExhibition.textContent = exhibitName;
    
    const date = state.bookingData.date;
    const days = ['일', '월', '화', '수', '목', '금', '토'];
    DOM.confirmValDate.textContent = `${date.getFullYear()}년 ${date.getMonth() + 1}월 ${date.getDate()}일 (${days[date.getDay()]})`;
    
    const sessionText = state.bookingData.session === "morning" ? "오전 회차 (10:00 ~ 13:00)" : "오후 회차 (14:00 ~ 17:00)";
    DOM.confirmValSession.textContent = sessionText;
    
    const authTypeLabel = state.currentUser.isStudent ? "학번" : "연락처";
    DOM.confirmValUser.textContent = `${state.currentUser.name} (${authTypeLabel}: ${state.currentUser.id})`;
    
    const t = state.bookingData.tickets;
    const totalPeople = t.general + t.student + t.senior;
    DOM.confirmValPeople.textContent = `일반 ${t.general}명 / 학생 ${t.student}명 / 경로 ${t.senior}명 (총 ${totalPeople}명)`;
    
    const totalPrice = (t.general * 10000) + (t.student * 5000) + (t.senior * 0);
    DOM.confirmValPrice.textContent = `${totalPrice.toLocaleString()}원`;
}

function confirmAndCommitReservation() {
    if (!state.currentUser || !state.bookingData.date || !state.bookingData.session) {
        showToast("예약 정보가 누락되었습니다. 다시 시도해 주세요.");
        return;
    }
    
    const resId = `RES-${Date.now().toString().slice(-6)}-${Math.floor(Math.random() * 900 + 100)}`;
    
    const newReservation = {
        resId: resId,
        userId: state.currentUser.id,
        exhibition: state.bookingData.exhibition,
        date: state.bookingData.date.toISOString(), // Convert date to JSON serializable format
        session: state.bookingData.session,
        tickets: { ...state.bookingData.tickets }
    };
    
    // Save to localStorage list of reservations
    let existingReservations = [];
    try {
        const savedList = localStorage.getItem("pottery_reservations");
        if (savedList) {
            existingReservations = JSON.parse(savedList);
            if (!Array.isArray(existingReservations)) {
                existingReservations = [];
            }
        }
    } catch (e) {
        console.error("Failed to parse reservations list:", e);
        existingReservations = [];
    }
    
    existingReservations.push(newReservation);
    localStorage.setItem("pottery_reservations", JSON.stringify(existingReservations));
    
    // Reset booking state
    state.bookingData.date = null;
    state.bookingData.session = null;
    state.bookingData.tickets = { general: 1, student: 0, senior: 0 };
    
    showToast("전시 예약이 성공적으로 확정되었습니다!");
    closeBookingModal();
    
    // Refresh user dashboard and list
    renderReservationsList();
    
    // Smooth scroll to my reservations section
    setTimeout(() => {
        window.location.hash = "#my-reservations-section";
    }, 500);
}

// --- MODULE 3: MY RESERVATIONS LIST & CANCEL ---
function renderReservationsList() {
    if (!state.currentUser) return;
    
    let allReservations = [];
    try {
        const savedList = localStorage.getItem("pottery_reservations");
        if (savedList) {
            allReservations = JSON.parse(savedList);
            if (!Array.isArray(allReservations)) {
                allReservations = [];
            }
        }
    } catch (e) {
        console.error("Failed to load reservations list:", e);
        allReservations = [];
        localStorage.removeItem("pottery_reservations");
    }
    
    // Filter bookings belonging to currently logged-in user
    const userReservations = allReservations.filter(res => res && res.userId === state.currentUser.id);
    
    // Update total count statistic
    DOM.statTotalCount.textContent = `${userReservations.length}건`;
    
    // Clear list container
    // Keep the "no reservations" banner as fallback
    DOM.reservationListContainer.innerHTML = "";
    
    if (userReservations.length === 0) {
        DOM.reservationListContainer.appendChild(DOM.noReservationsMessage);
        DOM.noReservationsMessage.classList.remove('hidden');
        return;
    }
    
    DOM.noReservationsMessage.classList.add('hidden');
    
    // Sort reservations: newest date first
    userReservations.sort((a, b) => new Date(a.date) - new Date(b.date));
    
    userReservations.forEach(res => {
        const era = ERA_DATA[res.exhibition];
        const resDate = new Date(res.date);
        const days = ['일', '월', '화', '수', '목', '금', '토'];
        const formattedDate = `${resDate.getFullYear()}년 ${resDate.getMonth() + 1}월 ${resDate.getDate()}일 (${days[resDate.getDay()]})`;
        const formattedSession = res.session === 'morning' ? '오전 (10:00 - 13:00)' : '오후 (14:00 - 17:00)';
        
        const totalPeople = res.tickets.general + res.tickets.student + res.tickets.senior;
        const ticketBreakdown = [];
        if (res.tickets.general > 0) ticketBreakdown.push(`일반 ${res.tickets.general}명`);
        if (res.tickets.student > 0) ticketBreakdown.push(`학생 ${res.tickets.student}명`);
        if (res.tickets.senior > 0) ticketBreakdown.push(`우대 ${res.tickets.senior}명`);
        
        const totalPrice = (res.tickets.general * 10000) + (res.tickets.student * 5000);
        
        const ticketCard = document.createElement('div');
        ticketCard.className = "reservation-card";
        ticketCard.innerHTML = `
            <div class="res-info-main">
                <div class="res-meta">
                    <span class="res-badge ${res.exhibition}">${era.tag}</span>
                    <span class="res-id">예약번호: ${res.resId}</span>
                </div>
                <h4 class="res-title">${era.title}</h4>
                <div class="res-date-time">🗓️ ${formattedDate} | ⏰ ${formattedSession}</div>
                <div class="res-details">관람 인원: ${ticketBreakdown.join(', ')} (총 ${totalPeople}명)</div>
            </div>
            <div class="res-action">
                <span class="res-price">${totalPrice.toLocaleString()}원</span>
                <button class="btn-cancel-reservation" data-resid="${res.resId}">예약 취소</button>
            </div>
        `;
        
        DOM.reservationListContainer.appendChild(ticketCard);
    });
    
    // Register Cancel button actions
    document.querySelectorAll('.btn-cancel-reservation').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const resId = e.target.getAttribute('data-resid');
            cancelReservation(resId);
        });
    });
}

function cancelReservation(resId) {
    if (confirm("정말로 해당 전시 예약을 취소하시겠습니까? 취소 후 복구는 불가능합니다.")) {
        const savedList = localStorage.getItem("pottery_reservations");
        if (savedList) {
            let reservations = JSON.parse(savedList);
            reservations = reservations.filter(res => res.resId !== resId);
            localStorage.setItem("pottery_reservations", JSON.stringify(reservations));
            
            showToast("예약이 정상적으로 취소되었습니다.");
            renderReservationsList();
        }
    }
}

// --- USER EVENT LISTENERS SETUP ---
function registerEventListeners() {
    // Logo Click (scroll to top)
    DOM.logoTitle.addEventListener('click', (e) => {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // Navigation Menu Scroll Links
    document.querySelectorAll('.nav-menu a, .hero-actions a').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href.startsWith('#')) {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    target.scrollIntoView({ behavior: 'smooth' });
                }
            }
        });
    });

    // Login/Logout Buttons Header
    DOM.btnHeaderLogin.addEventListener('click', () => {
        openBookingModal(); // Open booking modal starting at login step
    });
    DOM.btnHeaderLogout.addEventListener('click', clearUserSession);
    
    // Prompt login button
    DOM.btnPromptLogin.addEventListener('click', openBookingModal);

    // Era Tabs Selectors
    DOM.eraTabs.forEach(tab => {
        tab.addEventListener('click', (e) => {
            const era = tab.getAttribute('data-era');
            renderEraArchive(era);
        });
    });

    // Era Timeline Node Selectors
    DOM.timelineNodes.forEach(node => {
        node.addEventListener('click', () => {
            const era = node.getAttribute('data-node');
            renderEraArchive(era);
        });
    });

    // Start Booking Triggers
    DOM.btnBookingStart.addEventListener('click', openBookingModal);
    
    // Modal Close
    DOM.btnCloseModal.addEventListener('click', closeBookingModal);
    DOM.bookingModal.addEventListener('click', (e) => {
        if (e.target === DOM.bookingModal) closeBookingModal();
    });

    // Wizard Nav Controls
    DOM.btnWizardNext.addEventListener('click', validateAndProceed);
    DOM.btnWizardPrev.addEventListener('click', () => goToStep(state.currentStep - 1));
    DOM.btnWizardConfirm.addEventListener('click', confirmAndCommitReservation);

    // Auth Method change
    DOM.inputAuthMethod.addEventListener('change', (e) => {
        if (e.target.value === "student-id") {
            DOM.groupStudentId.classList.remove('hidden');
            DOM.groupPhone.classList.add('hidden');
        } else {
            DOM.groupStudentId.classList.add('hidden');
            DOM.groupPhone.classList.remove('hidden');
        }
    });

    // Exhibition selects in step 2
    DOM.exhibitCards.forEach(card => {
        card.addEventListener('click', () => {
            const exhibit = card.getAttribute('data-exhibit');
            selectExhibitionCard(exhibit);
        });
    });

    // Calendar Navigation Month changes
    DOM.calendarPrevMonth.addEventListener('click', () => {
        state.calendar.month--;
        if (state.calendar.month < 0) {
            state.calendar.month = 11;
            state.calendar.year--;
        }
        renderCalendar();
    });
    DOM.calendarNextMonth.addEventListener('click', () => {
        state.calendar.month++;
        if (state.calendar.month > 11) {
            state.calendar.month = 0;
            state.calendar.year++;
        }
        renderCalendar();
    });

    // Session time slot card clicks
    DOM.timeSlotCards.forEach(card => {
        card.addEventListener('click', () => {
            if (!card.classList.contains('disabled')) {
                const slot = card.getAttribute('data-slot');
                selectTimeSlot(slot);
            }
        });
    });

    // Quantity Controllers (Step 4)
    document.querySelectorAll('[data-ticket]').forEach(row => {
        const ticketType = row.getAttribute('data-ticket');
        row.querySelector('.btn-qty-minus').addEventListener('click', () => adjustTicketQuantity(ticketType, -1));
        row.querySelector('.btn-qty-plus').addEventListener('click', () => adjustTicketQuantity(ticketType, 1));
    });
}
