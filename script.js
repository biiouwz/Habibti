const welcomeScreen = document.getElementById("welcome-screen");
const appScreen = document.getElementById("app-screen");
const startButton = document.getElementById("start-button");

const sections = document.querySelectorAll(".survey-section");
const progressValue = document.getElementById("progress-value");
const progressNumber = document.getElementById("progress-number");
const progressLabel = document.getElementById("progress-label");
const prevButton = document.getElementById("prev-button");
const nextButton = document.getElementById("next-button");

const navItems = document.querySelectorAll(".nav-item");
const tabPages = document.querySelectorAll(".tab-page");

const sectionNames = [
    "활동 반경과 취미 이력",
    "취향 특성과 희망 취미",
    "추천 모드 선택",
];

let currentSection = 1;

startButton.addEventListener("click", () => {
    welcomeScreen.classList.remove("active");
    appScreen.classList.add("active");
});

function renderSurvey() {
    sections.forEach((section) => {
        const isCurrent = Number(section.dataset.section) === currentSection;

        section.classList.toggle("active", isCurrent);
    });

    progressValue.style.width = `${(currentSection / 3) * 100}%`;
    progressNumber.textContent = `${currentSection} / 3`;
    progressLabel.textContent = sectionNames[currentSection - 1];

    prevButton.classList.toggle("hidden", currentSection === 1);
    nextButton.textContent =
        currentSection === 3 ? "취향 분석 시작" : "다음";
}

function validateCurrentSection() {
    if (currentSection === 1) {
        const activityRadius = document.querySelector(
            "input[name='activity-radius']:checked",
        );

        const pastHobbies = document.getElementById("past-hobbies").value.trim();

        if (!activityRadius || !pastHobbies) {
            alert("활동 환경과 기존 취미를 입력해주세요.");
            return false;
        }
    }

    if (currentSection === 2) {
        const selectedTraits = document.querySelectorAll(
            "input[name='hobby-trait']:checked",
        );

        if (selectedTraits.length === 0) {
            alert("취미에서 중요하게 생각하는 요소를 1개 이상 골라주세요.");
            return false;
        }
    }

    return true;
}

function splitHobbies(value) {
    return value
        .split(",")
        .map((hobby) => hobby.trim())
        .filter(Boolean);
}

function saveHobbyProfile() {
    const pastHobbies = splitHobbies(
        document.getElementById("past-hobbies").value.trim(),
    );

    const wishHobbies = splitHobbies(
        document.getElementById("wish-hobbies").value.trim(),
    );

    const traits = [
        ...document.querySelectorAll("input[name='hobby-trait']:checked"),
    ].map((input) => input.value);

    const activityRadius = document.querySelector(
        "input[name='activity-radius']:checked",
    ).value;

    const recommendMode = document.querySelector(
        "input[name='recommend-mode']:checked",
    ).value;

    const userProfile = {
        activityRadius,
        pastHobbies,
        wishHobbies,
        traits,
        recommendMode,
    };

    localStorage.setItem(
        "habibti-hobby-profile",
        JSON.stringify(userProfile),
    );

    return userProfile;
}

nextButton.addEventListener("click", () => {
    if (!validateCurrentSection()) {
        return;
    }

    if (currentSection < 3) {
        currentSection += 1;
        renderSurvey();
        return;
    }

    const userProfile = saveHobbyProfile();

    const modeName =
        userProfile.recommendMode === "adjacent"
            ? "인접 모드"
            : "점프 모드";

    alert(
        `${modeName}로 취향 분석을 완료했어요.\n다음 화면에서 개인화된 취미 추천을 보여드릴게요.`,
    );

    console.log("저장된 사용자 취미 프로필:", userProfile);
});

prevButton.addEventListener("click", () => {
    if (currentSection <= 1) {
        return;
    }

    currentSection -= 1;
    renderSurvey();
});

document.querySelectorAll("[data-limit='2']").forEach((list) => {
    const checkboxes = list.querySelectorAll("input[type='checkbox']");

    checkboxes.forEach((checkbox) => {
        checkbox.addEventListener("change", () => {
            const selected = list.querySelectorAll(
                "input[type='checkbox']:checked",
            );

            if (selected.length > 2) {
                checkbox.checked = false;
                alert("취미 특성은 최대 2개까지 선택할 수 있어요.");
            }
        });
    });
});

navItems.forEach((navItem) => {
    navItem.addEventListener("click", () => {
        const selectedTab = navItem.dataset.tab;

        navItems.forEach((item) => {
            item.classList.toggle("active", item === navItem);
        });

        tabPages.forEach((page) => {
            page.classList.toggle(
                "active",
                page.dataset.page === selectedTab,
            );
        });
    });
});

renderSurvey();