const managers = [
  { username: "omar", password: "gu123", name: "Omar Hassan" },
  { username: "mona", password: "gu123", name: "Mona Ahmed" },
  { username: "youssef", password: "gu123", name: "Youssef Adel" },
  { username: "salma", password: "gu123", name: "Salma Tarek" }
];

let activeManager = null;

const SUBSCRIPTION_PERIODS = ["Per Session", "1 Month", "3 Months", "6 Months", "1 Year"];
const SUBSCRIPTION_STATUSES = ["Active", "Renewal Due", "Expired"];
const PAYMENT_METHODS = ["Cash", "Credit"];
const PAYMENT_STATUSES = ["Paid", "Pending"];
const OWNER_TYPES = ["Member", "Team"];

const clubs = [
  {
    name: "GU Club",
    manager: "Omar Hassan, Mona Ahmed, Youssef Adel, and Salma Tarek",
    location: "Galala University"
  }
];

const clubManagers = [
  {
    manager: "Omar Hassan",
    branches: "Male Dorms Branch",
    club: "GU Club"
  },
  {
    manager: "Mona Ahmed",
    branches: "Female Dorms Branch",
    club: "GU Club"
  },
  {
    manager: "Youssef Adel",
    branches: "Indoor Sports Hall Branch",
    club: "GU Club"
  },
  {
    manager: "Salma Tarek",
    branches: "Outdoor Courts Branch",
    club: "GU Club"
  }
];

const branches = [
  {
    name: "Male Dorms Branch",
    manager: "Omar Hassan",
    location: "Galala, male students' dorms, Building C, next to the laundry",
    sports: "Weightlifting, Gym"
  },
  {
    name: "Female Dorms Branch",
    manager: "Mona Ahmed",
    location: "Beside the female students' dorms at Galala University",
    sports: "Running Track, Gymnastics"
  },
  {
    name: "Indoor Sports Hall Branch",
    manager: "Youssef Adel",
    location: "Galala University indoor sports hall",
    sports: "Basketball, Volleyball, Handball, Table Tennis, Squash"
  },
  {
    name: "Outdoor Courts Branch",
    manager: "Salma Tarek",
    location: "Galala University outdoor courts zone",
    sports: "Football, Padel, Tennis"
  }
];

const sports = [
  { id: 101, name: "Weightlifting", numberOfTeams: 2 },
  { id: 102, name: "Football", numberOfTeams: 4 },
  { id: 103, name: "Basketball", numberOfTeams: 3 },
  { id: 104, name: "Padel", numberOfTeams: 2 },
  { id: 105, name: "Running Track", numberOfTeams: 1 },
  { id: 106, name: "Gymnastics", numberOfTeams: 1 },
  { id: 107, name: "Volleyball", numberOfTeams: 2 },
  { id: 108, name: "Tennis", numberOfTeams: 2 },
  { id: 109, name: "Handball", numberOfTeams: 2 },
  { id: 110, name: "Table Tennis", numberOfTeams: 1 },
  { id: 111, name: "Squash", numberOfTeams: 1 },
  { id: 112, name: "Swimming", numberOfTeams: 1 },
  { id: 113, name: "Chess", numberOfTeams: 1 },
  { id: 114, name: "Esports", numberOfTeams: 1 },
  { id: 115, name: "Strength Training", numberOfTeams: 2 },
  { id: 116, name: "Fitness", numberOfTeams: 2 }
];

const subscriptionPrices = {
  Weightlifting: priceTable([90, 300, 800, 1500, 2800], [350, 1000, 2700, 5100, 9500]),
  Football: priceTable([120, 400, 1100, 2100, 3900], [600, 1800, 5000, 9500, 18000]),
  Basketball: priceTable([110, 370, 1000, 1900, 3600], [520, 1600, 4400, 8400, 15800]),
  Padel: priceTable([150, 520, 1450, 2750, 5200], [700, 2200, 6200, 11800, 22400]),
  "Running Track": priceTable([70, 240, 650, 1200, 2200], [280, 850, 2300, 4300, 8000]),
  Gymnastics: priceTable([100, 340, 930, 1750, 3300], [430, 1300, 3600, 6800, 12800]),
  Volleyball: priceTable([100, 340, 920, 1750, 3300], [480, 1450, 4000, 7600, 14400]),
  Tennis: priceTable([130, 450, 1250, 2400, 4500], [520, 1600, 4500, 8600, 16200]),
  Handball: priceTable([95, 320, 880, 1650, 3100], [450, 1350, 3700, 7000, 13200]),
  "Table Tennis": priceTable([65, 220, 600, 1100, 2050], [240, 720, 2000, 3800, 7200]),
  Squash: priceTable([120, 400, 1100, 2100, 3950], [480, 1450, 4050, 7700, 14600]),
  Swimming: priceTable([110, 380, 1050, 2000, 3800], [460, 1400, 3900, 7400, 14000]),
  Chess: priceTable([50, 180, 480, 900, 1700], [180, 550, 1500, 2800, 5200]),
  Esports: priceTable([80, 270, 730, 1380, 2600], [320, 950, 2600, 4900, 9300]),
  "Strength Training": priceTable([95, 320, 880, 1680, 3150], [380, 1150, 3150, 6000, 11200]),
  Fitness: priceTable([85, 290, 780, 1450, 2700], [340, 1020, 2800, 5300, 9900])
};

const members = [
  { id: 1201, name: "Ahmed Hassan", phone: "01010000001", numberOfChildren: 0 },
  { id: 1188, name: "Mariam Ali", phone: "01010000002", numberOfChildren: 1 },
  { id: 1234, name: "Omar Khaled", phone: "01010000003", numberOfChildren: 0 },
  { id: 1112, name: "Nour Mohamed", phone: "01010000004", numberOfChildren: 2 },
  { id: 1199, name: "Youssef Adel", phone: "01010000005", numberOfChildren: 0 },
  { id: 1250, name: "Laila Samir", phone: "01010000006", numberOfChildren: 1 },
  { id: 1167, name: "Karim Mostafa", phone: "01010000007", numberOfChildren: 0 },
  { id: 1302, name: "Salma Tarek", phone: "01010000008", numberOfChildren: 3 },
  { id: 1144, name: "Hana Nabil", phone: "01010000009", numberOfChildren: 0 },
  { id: 1218, name: "Ziad Amr", phone: "01010000010", numberOfChildren: 1 },
  { id: 1277, name: "Farida Wael", phone: "01010000011", numberOfChildren: 0 },
  { id: 1131, name: "Malak Sherif", phone: "01010000012", numberOfChildren: 2 },
  { id: 1290, name: "Seif Hatem", phone: "01010000013", numberOfChildren: 0 },
  { id: 1105, name: "Jana Ashraf", phone: "01010000014", numberOfChildren: 1 },
  { id: 1241, name: "Adam Mahmoud", phone: "01010000015", numberOfChildren: 0 },
  { id: 1176, name: "Yara Ehab", phone: "01010000016", numberOfChildren: 2 },
  { id: 1263, name: "Mazen Alaa", phone: "01010000017", numberOfChildren: 0 },
  { id: 1120, name: "Habiba Fady", phone: "01010000018", numberOfChildren: 1 },
  { id: 1284, name: "Ali Gamal", phone: "01010000019", numberOfChildren: 0 },
  { id: 1155, name: "Menna Ibrahim", phone: "01010000020", numberOfChildren: 3 }
];

const teams = [
  { id: 201, name: "GU Iron Team", sport: "Weightlifting", branch: "Male Dorms Branch", memberIds: [1201, 1167, 1263, 1284] },
  { id: 202, name: "GU Falcons", sport: "Football", branch: "Outdoor Courts Branch", memberIds: [1234, 1199, 1218, 1290, 1241] },
  { id: 203, name: "GU Hoops", sport: "Basketball", branch: "Indoor Sports Hall Branch", memberIds: [1188, 1250, 1302, 1144] },
  { id: 204, name: "GU Padel Squad", sport: "Padel", branch: "Outdoor Courts Branch", memberIds: [1112, 1277, 1131, 1176] },
  { id: 205, name: "GU Runners", sport: "Running Track", branch: "Female Dorms Branch", memberIds: [1105, 1120, 1155] },
  { id: 206, name: "GU Gymnastics", sport: "Gymnastics", branch: "Female Dorms Branch", memberIds: [1188, 1277, 1120] },
  { id: 207, name: "GU Spikers", sport: "Volleyball", branch: "Indoor Sports Hall Branch", memberIds: [1234, 1250, 1218, 1176] },
  { id: 208, name: "GU Aces", sport: "Tennis", branch: "Outdoor Courts Branch", memberIds: [1167, 1277] },
  { id: 209, name: "GU Handball", sport: "Handball", branch: "Indoor Sports Hall Branch", memberIds: [1290, 1241, 1284, 1263] },
  { id: 210, name: "GU Table Tennis", sport: "Table Tennis", branch: "Indoor Sports Hall Branch", memberIds: [1144, 1120] },
  { id: 211, name: "GU Squash", sport: "Squash", branch: "Indoor Sports Hall Branch", memberIds: [1105, 1155] }
];

const bookingRules = {
  Football: {
    durations: [60, 90, 120],
    courts: ["Football Field A", "Football Field B"],
    teamRequired: true
  },
  Basketball: {
    durations: [60, 90],
    courts: ["Indoor Basketball Court", "Outdoor Basketball Court"],
    teamRequired: true
  },
  Padel: {
    durations: [60],
    courts: ["Padel Court 1", "Padel Court 2", "Padel Court 3"],
    teamRequired: true
  },
  Volleyball: {
    durations: [60, 90],
    courts: ["Indoor Volleyball Court"],
    teamRequired: true
  },
  Tennis: {
    durations: [60, 120],
    courts: ["Tennis Court 1", "Tennis Court 2"],
    teamRequired: false
  },
  Squash: {
    durations: [60],
    courts: ["Squash Court 1", "Squash Court 2"],
    teamRequired: false
  }
};

const bookings = [
  { id: 301, sport: "Football", date: todayDate(), startTime: "18:00", duration: 90, court: "Football Field A", ownerType: "Team", ownerId: 202, ownerName: "GU Falcons", status: "Reserved" },
  { id: 302, sport: "Basketball", date: todayDate(), startTime: "17:00", duration: 60, court: "Indoor Basketball Court", ownerType: "Team", ownerId: 203, ownerName: "GU Hoops", status: "Reserved" },
  { id: 303, sport: "Padel", date: todayDate(), startTime: "19:00", duration: 60, court: "Padel Court 1", ownerType: "Team", ownerId: 204, ownerName: "GU Padel Squad", status: "Reserved" }
];

const gymSchedules = [
  { id: 901, branch: "Male Dorms Branch", sport: "Weightlifting", audience: "Girls", startTime: "11:00", endTime: "16:00", status: "Training" },
  { id: 902, branch: "Male Dorms Branch", sport: "Weightlifting", audience: "Staff", startTime: "16:00", endTime: "17:00", status: "Cleaning and organizing" },
  { id: 903, branch: "Male Dorms Branch", sport: "Weightlifting", audience: "Boys", startTime: "17:00", endTime: "23:00", status: "Training" }
];

const subscriptions = [
  { id: 401, ownerType: "Member", ownerId: 1201, ownerName: "Ahmed Hassan", sport: "Fitness", plan: "Fitness Member Subscription", period: "1 Month", amount: 290, renewalDate: "2026-06-01", paymentMethod: "Cash", paymentStatus: "Paid", status: "Active" },
  { id: 402, ownerType: "Member", ownerId: 1188, ownerName: "Mariam Ali", sport: "Tennis", plan: "Tennis Member Subscription", period: "3 Months", amount: 1250, renewalDate: "2026-08-01", paymentMethod: "Credit", paymentStatus: "Pending", status: "Renewal Due" },
  { id: 403, ownerType: "Team", ownerId: 201, ownerName: "GU Iron Team", sport: "Weightlifting", plan: "Weightlifting Team Subscription", period: "6 Months", amount: 5100, renewalDate: "2026-11-01", paymentMethod: "Cash", paymentStatus: "Paid", status: "Active" },
  { id: 404, ownerType: "Member", ownerId: 1234, ownerName: "Omar Khaled", sport: "Football", plan: "Football Member Subscription", period: "Per Session", amount: 120, renewalDate: todayDate(), paymentMethod: "Cash", paymentStatus: "Paid", status: "Active" }
];

const competitions = [
  { id: 501, type: "Match", name: "GU Falcons vs GU Hoops", sport: "Basketball", date: "2026-05-18", status: "Scheduled" },
  { id: 502, type: "Tournament", name: "Spring Padel Cup", sport: "Padel", date: "2026-05-24", status: "Registration Open" },
  { id: 503, type: "Tournament", name: "Building C Strength Challenge", sport: "Weightlifting", date: "2026-06-03", status: "Planning" }
];

const payments = [
  { id: 601, ownerType: "Member", ownerId: 1201, ownerName: "Ahmed Hassan", item: "Gym Monthly Subscription", amount: 350, dueDate: "2026-05-15", method: "Cash", status: "Paid" },
  { id: 602, ownerType: "Member", ownerId: 1188, ownerName: "Mariam Ali", item: "Court Booking", amount: 120, dueDate: "2026-05-12", method: "Credit", status: "Pending" },
  { id: 603, ownerType: "Member", ownerId: 1167, ownerName: "Karim Mostafa", item: "Tournament Entry", amount: 200, dueDate: "2026-05-22", method: "Cash", status: "Pending" }
];

const reports = [
  { metric: "Active Subscriptions", value: "2", insight: "One renewal needs manager follow-up." },
  { metric: "Pending Payments", value: "2", insight: "EGP 320 pending collection." },
  { metric: "Paid Subscriptions", value: "2", insight: "One subscription payment is pending." },
  { metric: "Upcoming Competitions", value: "3", insight: "Next event is scheduled for 2026-05-18." }
];

const evaluations = [
  { id: 801, playerOrTeam: "GU Iron Team", sport: "Weightlifting", score: 91, notes: "Strong progress in form and consistency." },
  { id: 802, playerOrTeam: "GU Falcons", sport: "Football", score: 86, notes: "High stamina, needs tighter defensive shape." },
  { id: 803, playerOrTeam: "GU Padel Squad", sport: "Padel", score: 88, notes: "Good court coverage and doubles communication." }
];

loadSavedData();
ensureRequiredData();

const loginScreen = document.getElementById("loginScreen");
const appScreen = document.getElementById("appScreen");
const loginForm = document.getElementById("loginForm");
const messageBox = document.getElementById("messageBox");
const toastContainer = document.getElementById("toastContainer");
const dialog = document.getElementById("formDialog");
const dialogForm = document.getElementById("dialogForm");
const dialogTitle = document.getElementById("dialogTitle");
const dialogFields = document.getElementById("dialogFields");
const confirmDialog = document.getElementById("confirmDialog");
const confirmForm = document.getElementById("confirmForm");
const confirmTitle = document.getElementById("confirmTitle");
const confirmMessage = document.getElementById("confirmMessage");
const cancelConfirm = document.getElementById("cancelConfirm");
const bookingForm = document.getElementById("bookingForm");
const bookingSport = document.getElementById("bookingSport");
const bookingDate = document.getElementById("bookingDate");
const bookingStartTime = document.getElementById("bookingStartTime");
const bookingDuration = document.getElementById("bookingDuration");
const bookingCourt = document.getElementById("bookingCourt");
const bookingOwnerType = document.getElementById("bookingOwnerType");
const bookingOwner = document.getElementById("bookingOwner");

loginForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const username = document.getElementById("username").value.trim().toLowerCase();
  const password = document.getElementById("password").value;
  const manager = managers.find((item) => item.username === username && item.password === password);

  if (manager) {
    activeManager = manager;
    loginScreen.classList.add("hidden");
    appScreen.classList.remove("hidden");
    document.getElementById("currentManager").textContent = activeManager.name;
    renderAll();
    writeMessage(`Welcome ${activeManager.name}.\nGalala is our ground, where champions are found`);
    return;
  }

  writeLoginError("Invalid manager login.");
});

document.querySelectorAll(".tab").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".tab").forEach((tab) => tab.classList.remove("active"));
    document.querySelectorAll(".view").forEach((view) => view.classList.remove("active"));
    button.classList.add("active");
    document.getElementById(button.dataset.tab).classList.add("active");
  });
});

document.getElementById("sortClubs").addEventListener("click", () => {
  mergeSortClubManagersByName();
  renderClubs();
  writeMessage("Club manager rows sorted by manager name using Merge Sort.");
});

document.getElementById("searchClub").addEventListener("click", () => {
  openSearchForm("Search Club", "Club or manager name", (term) => {
    const results = clubManagers.filter((item) => matchesSearch(item, term));
    renderClubs(results);
    writeFilteredMessage("Club", results.length);
  }, recordsToSuggestions(clubManagers));
});
document.getElementById("showAllClubs").addEventListener("click", () => {
  renderClubs();
  writeMessage("Showing all club manager rows.");
});

document.getElementById("addBranch").addEventListener("click", () => openBranchForm("Add Branch", null));
document.getElementById("searchBranch").addEventListener("click", () => {
  openSearchForm("Search Branch", "Branch, manager, location, or sport", (term) => {
    const results = branches.filter((branch) => matchesSearch(branch, term, teamNamesForBranch(branch.name)));
    renderBranches(results);
    writeFilteredMessage("Branch", results.length);
  }, recordsToSuggestions(branches));
});
document.getElementById("showAllBranches").addEventListener("click", () => {
  renderBranches();
  writeMessage("Showing all branches.");
});
document.getElementById("addMember").addEventListener("click", () => openMemberForm("Add Member", null));
document.getElementById("addSport").addEventListener("click", () => openSportForm("Add Sport", null));
document.getElementById("searchSport").addEventListener("click", () => {
  openSearchForm("Search Sport", "Sport name, ID, or team", (term) => {
    const results = sports.filter((sport) => matchesSearch(sport, term, teamNamesForSport(sport.name)));
    renderSports(results);
    writeFilteredMessage("Sport", results.length);
  }, recordsToSuggestions(sports, teams.map((team) => team.name)));
});
document.getElementById("showAllSports").addEventListener("click", () => {
  renderSports();
  writeMessage("Showing all sports.");
});
document.getElementById("addTeam").addEventListener("click", () => openTeamForm("Add Team", null));
document.getElementById("searchTeam").addEventListener("click", () => {
  openSearchForm("Search Team", "Team, sport, branch, or member", (term) => {
    const results = teams.filter((team) => matchesSearch(team, term, memberNamesForTeam(team)));
    renderTeams(results);
    writeFilteredMessage("Team", results.length);
  }, recordsToSuggestions(teams, members.map((member) => member.name)));
});
document.getElementById("showAllTeams").addEventListener("click", () => {
  renderTeams();
  writeMessage("Showing all teams.");
});

document.getElementById("sortMembers").addEventListener("click", () => {
  quickSortMembersById();
  saveData();
  renderMembers();
  writeMessage("Members sorted by ID using Quick Sort.");
});

document.getElementById("searchMember").addEventListener("click", () => {
  openSearchForm("Search Member", "Member ID, name, phone, or team", (term) => {
    const results = members.filter((member) => matchesSearch(member, term, teamNamesForMember(member.id)));
    renderMembers(results);
    writeFilteredMessage("Member", results.length);
  }, recordsToSuggestions(members, teams.map((team) => team.name)));
});
document.getElementById("showAllMembers").addEventListener("click", () => {
  renderMembers();
  writeMessage("Showing all members.");
});

document.getElementById("sortSports").addEventListener("click", () => {
  mergeSortSportsByName();
  saveData();
  renderSports();
  writeMessage("Sports sorted by name using Merge Sort.");
});

document.getElementById("sortTeams").addEventListener("click", () => {
  replaceArray(teams, quickSort(teams, (a, b) => a.name.localeCompare(b.name)));
  saveData();
  renderTeams();
  writeMessage("Teams sorted by name using Quick Sort.");
});

document.getElementById("cancelDialog").addEventListener("click", () => dialog.close());
cancelConfirm.addEventListener("click", () => confirmDialog.close("cancel"));

bookingSport.addEventListener("change", () => {
  updateBookingOptions();
  enforceBookingOwnerTypeForSport();
  renderSchedule();
});
bookingDate.addEventListener("change", renderSchedule);
bookingStartTime.addEventListener("change", renderSchedule);
bookingDuration.addEventListener("change", renderSchedule);
bookingCourt.addEventListener("change", renderSchedule);
bookingOwnerType.addEventListener("change", updateBookingOwnerOptions);

bookingForm.addEventListener("submit", (event) => {
  event.preventDefault();
  addBooking();
});

document.getElementById("searchBooking").addEventListener("click", () => {
  openSearchForm("Search Booking", "Sport, date, time, court, or status", (term) => {
    const results = bookings.filter((booking) => matchesSearch(booking, term));
    renderBookings(results);
    writeFilteredMessage("Booking", results.length);
  }, recordsToSuggestions(bookings));
});
document.getElementById("showAllBookings").addEventListener("click", () => {
  renderBookings();
  writeMessage("Showing all upcoming bookings.");
});

addClickHandler("addGymSchedule", () => openGymScheduleForm("Add Gym Schedule", null));
addClickHandler("addSubscription", () => openSubscriptionForm("Add Subscription", null));
addClickHandler("addCompetition", () => openCompetitionForm("Add Match or Tournament", null));
addClickHandler("addPayment", () => openPaymentForm("Add Payment", null));
addClickHandler("addReport", () => openReportForm("Add Report", null));
addClickHandler("addEvaluation", () => openEvaluationForm("Add Evaluation", null));

addSearchHandlers("Gym Schedule", "searchGymSchedule", "showAllGymSchedule", "Branch, sport, group, time, or status", gymSchedules, renderGymSchedule);
addSearchHandlers("Subscription", "searchSubscription", "showAllSubscriptions", "Owner, sport, plan, period, price, payment, renewal date, or status", subscriptions, renderSubscriptions);
addSearchHandlers("Match or Tournament", "searchCompetition", "showAllCompetitions", "Type, name, sport, date, or status", competitions, renderCompetitions);
addSearchHandlers("Payment", "searchPayment", "showAllPayments", "Owner, item, amount, due date, method, or status", payments, renderPayments, subscriptions.map((subscription) => subscriptionPaymentItem(subscription)));
addSearchHandlers("Report", "searchReport", "showAllReports", "Metric, value, or insight", reports, renderReports);
addSearchHandlers("Evaluation", "searchEvaluation", "showAllEvaluations", "Player, team, sport, score, or notes", evaluations, renderEvaluations);

function openBranchForm(title, index) {
  const branch = index === null ? {} : branches[index];
  openForm(title, [
    { name: "name", label: "Branch Name", type: "text", value: branch.name },
    { name: "manager", label: "Manager", type: "text", value: branch.manager },
    { name: "location", label: "Location", type: "text", value: branch.location },
    { name: "sports", label: "Sports", type: "text", value: branch.sports }
  ], (values) => {
    const oldName = index === null ? null : branches[index].name;
    const next = { name: values.name, manager: values.manager, location: values.location, sports: values.sports };
    if (index === null) branches.push(next);
    else {
      branches[index] = next;
      teams.forEach((team) => {
        if (team.branch === oldName) team.branch = next.name;
      });
    }
    saveData();
    renderAll();
    writeMessage(index === null ? "Branch added." : "Branch updated.");
  });
}

function openMemberForm(title, index) {
  const member = index === null ? {} : members[index];
  openForm(title, [
    { name: "id", label: "Member ID", type: "number", value: member.id },
    { name: "name", label: "Name", type: "text", value: member.name },
    { name: "phone", label: "Phone", type: "text", value: member.phone },
    { name: "numberOfChildren", label: "Number of Children", type: "number", value: member.numberOfChildren }
  ], (values) => {
    const oldId = index === null ? null : members[index].id;
    const next = {
      id: Number(values.id),
      name: values.name,
      phone: values.phone,
      numberOfChildren: Number(values.numberOfChildren)
    };

    if (!Number.isInteger(next.id) || !Number.isInteger(next.numberOfChildren)) {
      writeMessage("Member ID and number of children must be numbers.");
      return;
    }

    if (memberIdExists(next.id, index)) {
      writeMessage("This member ID already exists. Use a unique ID so the member is not linked to another member's teams.");
      return;
    }

    if (index === null) members.push(next);
    else {
      members[index] = next;
      teams.forEach((team) => {
        team.memberIds = team.memberIds.map((id) => id === oldId ? next.id : id);
      });
    }
    saveData();
    renderAll();
    writeMessage(index === null ? "Member added." : "Member updated.");
  });
}

function openSportForm(title, index) {
  const sport = index === null ? {} : sports[index];
  openForm(title, [
    { name: "id", label: "Sport ID", type: "number", value: sport.id },
    { name: "name", label: "Sport Name", type: "text", value: sport.name },
    { name: "numberOfTeams", label: "Number of Teams", type: "number", value: sport.numberOfTeams }
  ], (values) => {
    const oldName = index === null ? null : sports[index].name;
    const next = {
      id: Number(values.id),
      name: values.name,
      numberOfTeams: Number(values.numberOfTeams)
    };

    if (!Number.isInteger(next.id) || !Number.isInteger(next.numberOfTeams)) {
      writeMessage("Sport ID and number of teams must be numbers.");
      return;
    }

    if (index === null) sports.push(next);
    else {
      sports[index] = next;
      teams.forEach((team) => {
        if (team.sport === oldName) team.sport = next.name;
      });
      renameBookingRule(oldName, next.name);
    }
    ensureBookingRuleForSport(next.name);
    saveData();
    renderAll();
    writeMessage(index === null ? "Sport added and enabled for booking." : "Sport updated and booking options refreshed.");
  });
}

function openTeamForm(title, index) {
  const team = index === null ? {} : teams[index];
  openForm(title, [
    { name: "id", label: "Team ID", type: "number", value: team.id },
    { name: "name", label: "Team Name", type: "text", value: team.name },
    { name: "sport", label: "Sport Name", type: "text", value: team.sport },
    { name: "branch", label: "Branch Name", type: "text", value: team.branch },
    { name: "memberIds", label: "Signed Member IDs, separated by commas", type: "text", value: team.memberIds ? team.memberIds.join(", ") : "" }
  ], (values) => {
    const next = {
      id: Number(values.id),
      name: values.name,
      sport: values.sport,
      branch: values.branch,
      memberIds: values.memberIds.split(",").map((id) => Number(id.trim())).filter((id) => Number.isInteger(id))
    };

    if (!Number.isInteger(next.id)) {
      writeMessage("Team ID must be a number.");
      return;
    }

    if (index === null) teams.push(next);
    else teams[index] = next;
    saveData();
    renderAll();
    writeMessage(index === null ? "Team added with signed members." : "Team updated.");
  });
}

function openGymScheduleForm(title, index) {
  const slot = index === null ? {} : gymSchedules[index];
  openForm(title, [
    { name: "branch", label: "Branch", type: "select", value: slot.branch || "Male Dorms Branch", options: branchOptions() },
    { name: "sport", label: "Sport", type: "select", value: slot.sport || "Weightlifting", options: sportOptions() },
    { name: "audience", label: "Group", type: "text", value: slot.audience },
    { name: "startTime", label: "Start Time", type: "time", value: slot.startTime },
    { name: "endTime", label: "End Time", type: "time", value: slot.endTime },
    { name: "status", label: "Status", type: "text", value: slot.status }
  ], (values) => {
    const next = { id: slot.id || Date.now(), ...values };
    if (index === null) gymSchedules.push(next);
    else gymSchedules[index] = next;
    saveData();
    renderAll();
    writeMessage(index === null ? "Gym schedule added." : "Gym schedule updated.");
  });
}

function subscriptionFields(subscription) {
  const ownerType = subscription.ownerType || "Member";
  const sport = subscription.sport || inferSubscriptionSport(subscription);

  return [
    { name: "ownerType", label: "Subscriber Type", type: "select", value: ownerType, options: fixedOptions(OWNER_TYPES) },
    { name: "ownerId", label: "Member or Team ID", type: "number", value: subscription.ownerId },
    { name: "sport", label: "Sport", type: "select", value: sport, options: sportOptions() },
    { name: "plan", label: "Plan", type: "text", value: subscription.plan || subscriptionPlanName(sport, ownerType) },
    { name: "period", label: "Subscription Period", type: "select", value: subscription.period || "1 Month", options: fixedOptions(SUBSCRIPTION_PERIODS) },
    { name: "renewalDate", label: "Renewal Date", type: "date", value: subscription.renewalDate },
    { name: "paymentMethod", label: "Payment Method", type: "select", value: subscription.paymentMethod || "Cash", options: fixedOptions(PAYMENT_METHODS) },
    { name: "paymentStatus", label: "Payment Status", type: "select", value: subscription.paymentStatus || "Paid", options: fixedOptions(PAYMENT_STATUSES) },
    { name: "status", label: "Subscription Status", type: "select", value: subscription.status || "Active", options: fixedOptions(SUBSCRIPTION_STATUSES) }
  ];
}

function buildSubscription(existingSubscription, values, owner) {
  return {
    id: existingSubscription.id || Date.now(),
    ownerType: values.ownerType,
    ownerId: Number(values.ownerId),
    ownerName: owner.name,
    sport: values.sport,
    plan: values.plan || subscriptionPlanName(values.sport, values.ownerType),
    period: values.period,
    amount: subscriptionPrice(values.sport, values.ownerType, values.period),
    renewalDate: values.renewalDate,
    paymentMethod: values.paymentMethod,
    paymentStatus: values.paymentStatus,
    status: values.status
  };
}

function subscriptionSaveMessage(subscription, index, removedBookings) {
  if (removedBookings > 0) {
    return `Subscription saved. ${removedBookings} booking(s) were removed because this subscription is ${subscription.status}.`;
  }
  if (subscription.paymentStatus === "Paid") {
    return `Subscription saved for EGP ${subscription.amount} and added to payments.`;
  }
  return index === null ? "Subscription added." : "Subscription updated.";
}

function openSubscriptionForm(title, index) {
  const subscription = index === null ? {} : subscriptions[index];
  openForm(title, subscriptionFields(subscription), (values) => {
    const owner = resolveOwner(values.ownerType, Number(values.ownerId));
    if (!owner) {
      writeMessage("Use a valid member or team ID for the subscription owner.");
      return;
    }

    const next = buildSubscription(subscription, values, owner);
    if (index === null) subscriptions.push(next);
    else subscriptions[index] = next;

    syncSubscriptionPayment(next);
    const removedBookings = pruneBookingsForBlockedSubscription(next);
    saveData();
    renderAll();
    writeMessage(subscriptionSaveMessage(next, index, removedBookings));
  });
}

function openCompetitionForm(title, index) {
  const competition = index === null ? {} : competitions[index];
  openForm(title, [
    { name: "type", label: "Type", type: "select", value: competition.type || "Match", options: fixedOptions(["Match", "Tournament"]) },
    { name: "name", label: "Name", type: "text", value: competition.name },
    { name: "sport", label: "Sport", type: "select", value: competition.sport || "Football", options: sportOptions() },
    { name: "date", label: "Date", type: "date", value: competition.date },
    { name: "status", label: "Status", type: "text", value: competition.status || "Scheduled" }
  ], (values) => {
    const next = { id: competition.id || Date.now(), ...values };
    if (index === null) competitions.push(next);
    else competitions[index] = next;
    saveData();
    renderAll();
    writeMessage(index === null ? "Match or tournament added." : "Match or tournament updated.");
  });
}

function openPaymentForm(title, index) {
  const payment = index === null ? {} : payments[index];
  openForm(title, [
    { name: "ownerType", label: "Payer Type", type: "select", value: payment.ownerType || "Member", options: fixedOptions(OWNER_TYPES) },
    { name: "ownerId", label: "Member or Team ID", type: "number", value: payment.ownerId },
    { name: "item", label: "Item", type: "text", value: payment.item },
    { name: "amount", label: "Amount", type: "number", value: payment.amount },
    { name: "dueDate", label: "Due Date", type: "date", value: payment.dueDate },
    { name: "method", label: "Payment Method", type: "select", value: payment.method || "Cash", options: fixedOptions(PAYMENT_METHODS) },
    { name: "status", label: "Status", type: "select", value: payment.status || "Paid", options: fixedOptions(PAYMENT_STATUSES) }
  ], (values) => {
    const owner = resolveOwner(values.ownerType, Number(values.ownerId));
    if (!owner) {
      writeMessage("Use a valid member or team ID for the payment owner.");
      return;
    }

    const next = {
      id: payment.id || Date.now(),
      ownerType: values.ownerType,
      ownerId: Number(values.ownerId),
      ownerName: owner.name,
      item: values.item,
      amount: Number(values.amount),
      dueDate: values.dueDate,
      method: values.method,
      status: values.status
    };
    if (!Number.isFinite(next.amount)) {
      writeMessage("Payment amount must be a number.");
      return;
    }
    if (index === null) payments.push(next);
    else payments[index] = next;
    saveData();
    renderAll();
    writeMessage(index === null ? "Payment added." : "Payment updated.");
  });
}

function openReportForm(title, index) {
  const report = index === null ? {} : reports[index];
  openForm(title, [
    { name: "metric", label: "Metric", type: "text", value: report.metric },
    { name: "value", label: "Value", type: "text", value: report.value },
    { name: "insight", label: "Insight", type: "text", value: report.insight }
  ], (values) => {
    if (index === null) reports.push(values);
    else reports[index] = values;
    saveData();
    renderAll();
    writeMessage(index === null ? "Report added." : "Report updated.");
  });
}

function openEvaluationForm(title, index) {
  const evaluation = index === null ? {} : evaluations[index];
  openForm(title, [
    { name: "playerOrTeam", label: "Player or Team", type: "text", value: evaluation.playerOrTeam },
    { name: "sport", label: "Sport", type: "select", value: evaluation.sport || "Football", options: sportOptions() },
    { name: "score", label: "Score", type: "number", value: evaluation.score },
    { name: "notes", label: "Notes", type: "text", value: evaluation.notes }
  ], (values) => {
    const next = {
      id: evaluation.id || Date.now(),
      playerOrTeam: values.playerOrTeam,
      sport: values.sport,
      score: Number(values.score),
      notes: values.notes
    };
    if (!Number.isFinite(next.score)) {
      writeMessage("Evaluation score must be a number.");
      return;
    }
    if (index === null) evaluations.push(next);
    else evaluations[index] = next;
    saveData();
    renderAll();
    writeMessage(index === null ? "Evaluation added." : "Evaluation updated.");
  });
}

function mergeSort(items, compare) {
  if (items.length <= 1) return [...items];

  const middle = Math.floor(items.length / 2);
  const left = mergeSort(items.slice(0, middle), compare);
  const right = mergeSort(items.slice(middle), compare);
  return mergeSorted(left, right, compare);
}

function mergeSorted(left, right, compare) {
  const result = [];
  let leftIndex = 0;
  let rightIndex = 0;

  while (leftIndex < left.length && rightIndex < right.length) {
    if (compare(left[leftIndex], right[rightIndex]) <= 0) {
      result.push(left[leftIndex]);
      leftIndex += 1;
    } else {
      result.push(right[rightIndex]);
      rightIndex += 1;
    }
  }

  return result.concat(left.slice(leftIndex), right.slice(rightIndex));
}

function quickSort(items, compare) {
  if (items.length <= 1) return [...items];

  const [pivot, ...rest] = items;
  const lower = rest.filter((item) => compare(item, pivot) < 0);
  const higherOrEqual = rest.filter((item) => compare(item, pivot) >= 0);

  return [
    ...quickSort(lower, compare),
    pivot,
    ...quickSort(higherOrEqual, compare)
  ];
}

function mergeSortClubManagersByName() {
  replaceArray(clubManagers, mergeSort(clubManagers, (a, b) => a.manager.localeCompare(b.manager)));
}

function quickSortMembersById() {
  replaceArray(members, quickSort(members, (a, b) => a.id - b.id));
}

function mergeSortSportsByName() {
  replaceArray(sports, mergeSort(sports, (a, b) => a.name.localeCompare(b.name)));
}

function renderAll() {
  renderClubs();
  renderBranches();
  renderMembers();
  renderSports();
  renderTeams();
  renderGymSchedule();
  renderSubscriptions();
  renderCompetitions();
  renderPayments();
  renderReports();
  renderEvaluations();
  updateBookingOptions();
  renderBookings();
  renderSchedule();
  renderStats();
}

function renderClubs(rows = clubManagers) {
  const target = document.getElementById("clubRows");
  target.innerHTML = "";

  rows.forEach((manager) => {
    const tr = document.createElement("tr");
    [manager.manager, manager.branches, manager.club].forEach((value) => {
      const td = document.createElement("td");
      td.textContent = value || "-";
      tr.appendChild(td);
    });
    target.appendChild(tr);
  });
}

function renderBranches(rows = branches) {
  const target = document.getElementById("branchRows");
  target.innerHTML = "";

  rows.forEach((branch) => {
    const realIndex = branches.indexOf(branch);
    const tr = document.createElement("tr");

    const branchCell = document.createElement("td");
    const branchButton = document.createElement("button");
    branchButton.className = "link-action";
    branchButton.type = "button";
    branchButton.textContent = branch.name;
    branchButton.addEventListener("click", () => showBranchDetails(branch.name));
    branchCell.appendChild(branchButton);
    tr.appendChild(branchCell);

    [branch.manager, branch.location, branch.sports, teamNamesForBranch(branch.name)].forEach((value) => {
      const td = document.createElement("td");
      td.textContent = value || "-";
      tr.appendChild(td);
    });

    const actionCell = document.createElement("td");
    const editButton = document.createElement("button");
    editButton.className = "row-action";
    editButton.type = "button";
    editButton.textContent = "Edit";
    editButton.addEventListener("click", () => openBranchForm("Edit Record", realIndex));

    const deleteButton = document.createElement("button");
    deleteButton.className = "row-action delete-action";
    deleteButton.type = "button";
    deleteButton.textContent = "Delete";
    deleteButton.addEventListener("click", () => deleteBranch(realIndex));

    actionCell.appendChild(editButton);
    actionCell.appendChild(deleteButton);
    tr.appendChild(actionCell);
    target.appendChild(tr);
  });
}

function renderMembers(rows = members) {
  renderRows("memberRows", rows, (member) => [
    member.id,
    member.name,
    member.phone,
    member.numberOfChildren,
    teamNamesForMember(member.id)
  ], openMemberForm, deleteMember, (member) => members.indexOf(member));
}

function renderSports(rows = sports) {
  renderRows("sportRows", rows, (sport) => [
    sport.id,
    sport.name,
    sport.numberOfTeams,
    teamNamesForSport(sport.name)
  ], openSportForm, deleteSport, (sport) => sports.indexOf(sport));
}

function renderTeams(rows = teams) {
  renderRows("teamRows", rows, (team) => [
    team.id,
    team.name,
    team.sport,
    team.branch,
    memberNamesForTeam(team)
  ], openTeamForm, deleteTeam, (team) => teams.indexOf(team));
}

function renderGymSchedule(rows = gymSchedules) {
  renderRowsIfPresent("gymScheduleRows", rows, (slot) => [
    slot.branch,
    slot.sport,
    slot.audience,
    `${slot.startTime} - ${slot.endTime}`,
    slot.status
  ], openGymScheduleForm, deleteGymSchedule, (slot) => gymSchedules.indexOf(slot));
}

function renderSubscriptions(rows = subscriptions) {
  renderRowsIfPresent("subscriptionRows", rows, (subscription) => [
    subscription.id,
    `${subscription.ownerName} (${subscription.ownerType} ${subscription.ownerId})`,
    subscription.sport,
    subscription.plan,
    subscription.period,
    `EGP ${subscription.amount}`,
    subscription.renewalDate,
    `${subscription.paymentMethod} / ${subscription.paymentStatus}`,
    subscription.status
  ], openSubscriptionForm, deleteSubscription, (subscription) => subscriptions.indexOf(subscription));
}

function renderCompetitions(rows = competitions) {
  renderRowsIfPresent("competitionRows", rows, (competition) => [
    competition.id,
    competition.type,
    competition.name,
    competition.sport,
    competition.date,
    competition.status
  ], openCompetitionForm, deleteCompetition, (competition) => competitions.indexOf(competition));
}

function renderPayments(rows = payments) {
  renderRowsIfPresent("paymentRows", rows, (payment) => [
    payment.id,
    `${payment.ownerName} (${payment.ownerType} ${payment.ownerId})`,
    payment.item,
    `EGP ${payment.amount}`,
    payment.dueDate,
    payment.method,
    payment.status
  ], openPaymentForm, deletePayment, (payment) => payments.indexOf(payment));
}

function renderReports(rows = reports) {
  renderRowsIfPresent("reportRows", rows, (report) => [
    report.metric,
    report.value,
    report.insight
  ], openReportForm, deleteReport, (report) => reports.indexOf(report));
}

function renderEvaluations(rows = evaluations) {
  renderRowsIfPresent("evaluationRows", rows, (evaluation) => [
    evaluation.id,
    evaluation.playerOrTeam,
    evaluation.sport,
    evaluation.score,
    evaluation.notes
  ], openEvaluationForm, deleteEvaluation, (evaluation) => evaluations.indexOf(evaluation));
}

function renderRows(targetId, rows, getCells, editHandler, deleteHandler, resolveIndex) {
  const target = document.getElementById(targetId);
  target.innerHTML = "";

  rows.forEach((row, index) => {
    const realIndex = resolveIndex ? resolveIndex(row, index) : index;
    const tr = document.createElement("tr");
    getCells(row).forEach((value) => {
      const td = document.createElement("td");
      td.textContent = value || "-";
      tr.appendChild(td);
    });

    const actionCell = document.createElement("td");
    const editButton = document.createElement("button");
    editButton.className = "row-action";
    editButton.type = "button";
    editButton.textContent = "Edit";
    editButton.addEventListener("click", () => editHandler("Edit Record", realIndex));

    const deleteButton = document.createElement("button");
    deleteButton.className = "row-action delete-action";
    deleteButton.type = "button";
    deleteButton.textContent = "Delete";
    deleteButton.addEventListener("click", () => deleteHandler(realIndex));

    actionCell.appendChild(editButton);
    actionCell.appendChild(deleteButton);
    tr.appendChild(actionCell);

    target.appendChild(tr);
  });
}

function renderRowsIfPresent(targetId, rows, getCells, editHandler, deleteHandler, resolveIndex) {
  const target = document.getElementById(targetId);
  if (!target) return;
  renderRows(targetId, rows, getCells, editHandler, deleteHandler, resolveIndex);
}

function renderStats() {
  document.getElementById("branchCount").textContent = branches.length;
  document.getElementById("memberCount").textContent = members.length;
  document.getElementById("sportCount").textContent = sports.length;
  document.getElementById("teamCount").textContent = teams.length;
  document.getElementById("bookingCount").textContent = bookings.length;
}

function appendBranchDetail(target, branch) {
  const branchTeams = teams.filter((team) => team.branch === branch.name);
  const branchSports = uniqueValues([
    ...branch.sports.split(",").map((sport) => sport.trim()).filter(Boolean),
    ...branchTeams.map((team) => team.sport)
  ]);
  const branchMembers = members.filter((member) =>
    branchTeams.some((team) => team.memberIds.includes(member.id))
  );
  const branchBookings = bookings.filter((booking) => bookingBelongsToClub(booking, branchTeams));
  const branchGymSchedule = gymSchedules
    .filter((slot) => slot.branch === branch.name)
    .map((slot) => `${slot.sport} | ${slot.audience} | ${slot.startTime} - ${slot.endTime} | ${slot.status}`);

  const branchPanel = document.createElement("section");
  branchPanel.className = "branch-detail";

  const heading = document.createElement("h4");
  heading.textContent = branch.name;
  branchPanel.appendChild(heading);

  const location = document.createElement("p");
  location.textContent = `Manager: ${branch.manager} | Location: ${branch.location}`;
  branchPanel.appendChild(location);

  appendDetailSection(branchPanel, "Sports", branchSports);
  appendDetailSection(branchPanel, "Teams", branchTeams.map((team) => `${team.name} (${team.sport})`));
  appendDetailSection(branchPanel, "Members", branchMembers.map((member) => `${member.name} (${member.id})`));
  appendDetailSection(branchPanel, "Bookings", branchBookings.map((booking) =>
    `${booking.sport} | ${booking.date} ${booking.startTime} | ${booking.court} | ${bookingOwnerLabel(booking)} | ${booking.status}`
  ));
  appendDetailSection(branchPanel, "Gym Schedule", branchGymSchedule);

  target.appendChild(branchPanel);
}

function showBranchDetails(branchName) {
  const target = document.getElementById("branchDetails");
  if (!target) return;

  const branch = branches.find((item) => item.name === branchName);
  target.innerHTML = "";

  if (!branch) {
    const empty = document.createElement("p");
    empty.textContent = "Branch not found.";
    target.appendChild(empty);
    return;
  }

  const title = document.createElement("h3");
  title.textContent = branch.name;
  target.appendChild(title);

  appendBranchDetail(target, branch);

  writeMessage(`Showing details for ${branch.name}.`);
}

function bookingBelongsToClub(booking, connectedTeams) {
  if (booking.ownerType === "Team") {
    return connectedTeams.some((team) => team.id === Number(booking.ownerId));
  }

  return connectedTeams.some((team) => team.memberIds.includes(Number(booking.ownerId)));
}

function uniqueValues(values) {
  return [...new Set(values.filter(Boolean))];
}

function appendDetailSection(target, title, items) {
  const section = document.createElement("section");
  section.className = "detail-section";

  const heading = document.createElement("h4");
  heading.textContent = `${title} (${items.length})`;
  section.appendChild(heading);

  if (items.length === 0) {
    const empty = document.createElement("p");
    empty.textContent = "-";
    section.appendChild(empty);
  } else {
    const list = document.createElement("ul");
    items.forEach((item) => {
      const li = document.createElement("li");
      li.textContent = item;
      list.appendChild(li);
    });
    section.appendChild(list);
  }

  target.appendChild(section);
}

async function deleteBranch(index) {
  const branch = branches[index];
  if (!await showConfirm("Delete Branch", `Delete ${branch.name}? Teams signed to this branch will also be deleted.`)) return;
  branches.splice(index, 1);
  removeMatching(teams, (team) => team.branch === branch.name);
  saveData();
  renderAll();
  writeMessage("Branch deleted with its related teams.");
}

async function deleteMember(index) {
  const member = members[index];
  if (!await showConfirm("Delete Member", `Delete ${member.name}? This member will be removed from signed teams.`)) return;
  members.splice(index, 1);
  teams.forEach((team) => {
    team.memberIds = team.memberIds.filter((id) => id !== member.id);
  });
  saveData();
  renderAll();
  writeMessage("Member deleted and removed from teams.");
}

async function deleteSport(index) {
  const sport = sports[index];
  if (!await showConfirm("Delete Sport", `Delete ${sport.name}? Teams for this sport will also be deleted.`)) return;
  sports.splice(index, 1);
  removeMatching(teams, (team) => team.sport === sport.name);
  saveData();
  renderAll();
  writeMessage("Sport deleted with its related teams.");
}

async function deleteTeam(index) {
  const team = teams[index];
  if (!await showConfirm("Delete Team", `Delete ${team.name}?`)) return;
  teams.splice(index, 1);
  saveData();
  renderAll();
  writeMessage("Team deleted.");
}

async function deleteGymSchedule(index) {
  const slot = gymSchedules[index];
  if (!await showConfirm("Delete Gym Schedule", `Delete ${slot.audience} gym schedule?`)) return;
  gymSchedules.splice(index, 1);
  saveData();
  renderAll();
  writeMessage("Gym schedule deleted.");
}

async function deleteSubscription(index) {
  const subscription = subscriptions[index];
  if (!await showConfirm("Delete Subscription", `Delete subscription for ${subscription.ownerName}?`)) return;
  subscriptions.splice(index, 1);
  removeMatching(payments, (payment) => payment.subscriptionId === subscription.id);
  saveData();
  renderAll();
  writeMessage("Subscription deleted.");
}

async function deleteCompetition(index) {
  const competition = competitions[index];
  if (!await showConfirm("Delete Match or Tournament", `Delete ${competition.name}?`)) return;
  competitions.splice(index, 1);
  saveData();
  renderAll();
  writeMessage("Match or tournament deleted.");
}

async function deletePayment(index) {
  const payment = payments[index];
  if (!await showConfirm("Delete Payment", `Delete payment for ${payment.ownerName}?`)) return;
  payments.splice(index, 1);
  saveData();
  renderAll();
  writeMessage("Payment deleted.");
}

async function deleteReport(index) {
  const report = reports[index];
  if (!await showConfirm("Delete Report", `Delete report ${report.metric}?`)) return;
  reports.splice(index, 1);
  saveData();
  renderAll();
  writeMessage("Report deleted.");
}

async function deleteEvaluation(index) {
  const evaluation = evaluations[index];
  if (!await showConfirm("Delete Evaluation", `Delete evaluation for ${evaluation.playerOrTeam}?`)) return;
  evaluations.splice(index, 1);
  saveData();
  renderAll();
  writeMessage("Evaluation deleted.");
}

async function deleteBookingById(bookingId) {
  const booking = bookings.find((item) => item.id === bookingId);
  if (!booking) return;
  const realIndex = bookings.findIndex((item) => item.id === booking.id);
  if (!await showConfirm("Cancel Booking", `Cancel ${booking.sport} booking on ${booking.date} at ${booking.startTime}?`)) return;
  bookings.splice(realIndex, 1);
  saveData();
  renderAll();
  writeMessage("Booking cancelled.");
}

function openBookingForm(title, bookingId) {
  const index = bookings.findIndex((item) => item.id === bookingId);
  if (index < 0) return;

  const booking = bookings[index];
  openForm(title, [
    { name: "sport", label: "Sport", type: "select", value: booking.sport, options: bookingSportOptions() },
    { name: "date", label: "Match Date", type: "date", value: booking.date },
    { name: "startTime", label: "Start Time", type: "select", value: booking.startTime, options: timeOptions().map((time) => ({ value: time, label: time })) },
    { name: "duration", label: "Duration", type: "number", value: booking.duration },
    { name: "court", label: "Court", type: "text", value: booking.court },
    { name: "ownerType", label: "Booked By", type: "select", value: booking.ownerType || "Member", options: fixedOptions(OWNER_TYPES) },
    { name: "ownerId", label: "Member or Team ID", type: "number", value: booking.ownerId },
    { name: "status", label: "Status", type: "select", value: booking.status || "Reserved", options: fixedOptions(["Reserved", "Cancelled", "Completed"]) }
  ], (values) => {
    if (sportRequiresTeam(values.sport)) {
      values.ownerType = "Team";
    }

    const owner = resolveOwner(values.ownerType, Number(values.ownerId));
    if (!owner) {
      writeMessage("Use a valid member or team ID for the booking owner.");
      return;
    }

    const next = {
      id: booking.id,
      sport: values.sport,
      date: values.date,
      startTime: values.startTime,
      duration: Number(values.duration),
      court: values.court,
      ownerType: values.ownerType,
      ownerId: Number(values.ownerId),
      ownerName: owner.name,
      status: values.status
    };
    if (sportRequiresTeam(next.sport) && next.ownerType !== "Team") {
      writeMessage(`${next.sport} bookings must be linked to a team.`);
      return;
    }
    if (!ownerMatchesRequiredSport(next)) {
      writeMessage(`${next.sport} bookings must use a ${next.sport} team.`);
      return;
    }
    if (hasBookingConflict(next, booking.id)) {
      writeMessage("This edited booking overlaps another booking on the selected court.");
      return;
    }
    const pendingReason = bookingBlockedReason(next.ownerType, next.ownerId, next.sport);
    if (next.status === "Reserved" && pendingReason) {
      writeMessage(pendingReason);
      return;
    }
    bookings[index] = next;
    saveData();
    renderAll();
    writeMessage("Booking updated.");
  });
}

function addBooking() {
  enforceBookingOwnerTypeForSport();
  const owner = resolveOwner(bookingOwnerType.value, Number(bookingOwner.value));
  const next = {
    id: Date.now(),
    sport: bookingSport.value,
    date: bookingDate.value,
    startTime: bookingStartTime.value,
    duration: Number(bookingDuration.value),
    court: bookingCourt.value,
    ownerType: bookingOwnerType.value,
    ownerId: Number(bookingOwner.value),
    ownerName: owner ? owner.name : "",
    status: "Reserved"
  };

  if (!next.date || !next.startTime || !next.duration || !next.court || !owner) {
    writeMessage("Please complete all booking fields.");
    return;
  }

  if (sportRequiresTeam(next.sport) && next.ownerType !== "Team") {
    writeMessage(`${next.sport} bookings must be linked to a team.`);
    return;
  }
  if (!ownerMatchesRequiredSport(next)) {
    writeMessage(`${next.sport} bookings must use a ${next.sport} team.`);
    return;
  }

  const pendingReason = bookingBlockedReason(next.ownerType, next.ownerId, next.sport);
  if (pendingReason) {
    writeMessage(pendingReason);
    return;
  }

  if (hasBookingConflict(next)) {
    writeMessage("This time slot is already reserved for the selected court. Choose another time or court.");
    renderSchedule();
    return;
  }

  bookings.push(next);
  const consumedSubscription = consumeOneSessionSubscription(next);
  saveData();
  renderAll();
  writeMessage(consumedSubscription
    ? `Booking confirmed and one-session subscription expired:\n${next.sport} | ${next.date} | ${next.startTime} | ${next.duration} minutes | ${next.court} | ${next.ownerName}`
    : `Booking confirmed:\n${next.sport} | ${next.date} | ${next.startTime} | ${next.duration} minutes | ${next.court} | ${next.ownerName}`);
}

function updateBookingOptions() {
  if (!bookingSport) return;

  if (!bookingDate.value) {
    bookingDate.value = todayDate();
  }

  fillSelect(bookingSport, bookingSportOptions());

  const rule = bookingRules[bookingSport.value] || defaultBookingRule(bookingSport.value);

  fillSelect(bookingDuration, rule.durations.map((duration) => ({
    value: duration,
    label: `${duration} minutes`
  })));
  fillSelect(bookingCourt, rule.courts.map((court) => ({
    value: court,
    label: court
  })));
  fillSelect(bookingStartTime, timeOptions().map((time) => ({
    value: time,
    label: time
  })));
  updateBookingOwnerOptions();
}

function updateBookingOwnerOptions() {
  if (!bookingOwnerType || !bookingOwner) return;

  enforceBookingOwnerTypeForSport();
  const source = bookingOwnerType.value === "Team" ? teamsForSport(bookingSport.value) : members;
  fillSelect(bookingOwner, source.map((item) => ({
    value: item.id,
    label: `${item.name} (${item.id})`
  })));
}

function enforceBookingOwnerTypeForSport() {
  if (!bookingOwnerType || !bookingSport) return;
  const requiresTeam = sportRequiresTeam(bookingSport.value);
  if (requiresTeam) {
    bookingOwnerType.value = "Team";
  }
  bookingOwnerType.disabled = requiresTeam;
}

function renderBookings(rows = sortedUpcomingBookings()) {
  const target = document.getElementById("bookingRows");
  if (!target) return;

  target.innerHTML = "";
  rows.forEach((booking) => {
    const tr = document.createElement("tr");
    [
      booking.sport,
      booking.date,
      booking.startTime,
      `${booking.duration} min`,
      booking.court,
      bookingOwnerLabel(booking),
      booking.status
    ].forEach((value) => {
      const td = document.createElement("td");
      td.textContent = value;
      tr.appendChild(td);
    });

    const actionCell = document.createElement("td");
    const editButton = document.createElement("button");
    editButton.className = "row-action";
    editButton.type = "button";
    editButton.textContent = "Edit";
    editButton.addEventListener("click", () => openBookingForm("Edit Booking", booking.id));

    const deleteButton = document.createElement("button");
    deleteButton.className = "row-action delete-action";
    deleteButton.type = "button";
    deleteButton.textContent = "Cancel";
    deleteButton.addEventListener("click", () => deleteBookingById(booking.id));
    actionCell.appendChild(editButton);
    actionCell.appendChild(deleteButton);
    tr.appendChild(actionCell);
    target.appendChild(tr);
  });
}

function bookingOwnerLabel(booking) {
  return booking.ownerName ? `${booking.ownerName} (${booking.ownerType || "Member"} ${booking.ownerId || "-"})` : "-";
}

function renderSchedule() {
  const target = document.getElementById("scheduleSlots");
  const label = document.getElementById("scheduleLabel");
  if (!target || !label) return;

  const selectedSport = bookingSport.value;
  const selectedDate = bookingDate.value || todayDate();
  const selectedCourt = bookingCourt.value;
  const slots = timeOptions();

  label.textContent = `${selectedSport} | ${selectedDate} | ${selectedCourt}`;
  target.innerHTML = "";

  slots.forEach((time) => {
    const reserved = isSlotOccupied({
      date: selectedDate,
      startTime: time,
      court: selectedCourt
    });
    const slot = document.createElement("button");
    slot.type = "button";
    slot.className = reserved ? "slot reserved" : "slot available";
    slot.textContent = reserved ? `${time} Reserved` : `${time} Available`;
    slot.disabled = reserved;
    slot.addEventListener("click", () => {
      bookingStartTime.value = time;
      renderSchedule();
    });
    target.appendChild(slot);
  });
}

function isSlotOccupied(candidate) {
  const slotStart = minutesFromTime(candidate.startTime);
  const slotEnd = slotStart + 60;

  return bookings.some((booking) => {
    if (booking.date !== candidate.date || booking.court !== candidate.court) {
      return false;
    }

    const bookedStart = minutesFromTime(booking.startTime);
    const bookedEnd = bookedStart + Number(booking.duration);
    return slotStart < bookedEnd && slotEnd > bookedStart;
  });
}

function hasBookingConflict(candidate, ignoredBookingId = null) {
  const start = minutesFromTime(candidate.startTime);
  const end = start + Number(candidate.duration);

  return bookings.some((booking) => {
    if (booking.id === ignoredBookingId) return false;
    if (booking.date !== candidate.date || booking.court !== candidate.court) {
      return false;
    }

    const bookedStart = minutesFromTime(booking.startTime);
    const bookedEnd = bookedStart + Number(booking.duration);
    return start < bookedEnd && end > bookedStart;
  });
}

function sortedUpcomingBookings() {
  const today = todayDate();
  return [...bookings]
    .filter((booking) => booking.date >= today)
    .sort((a, b) => `${a.date} ${a.startTime}`.localeCompare(`${b.date} ${b.startTime}`));
}

function fillSelect(select, options) {
  const current = select.value;
  select.innerHTML = "";
  options.forEach((option) => {
    const element = document.createElement("option");
    element.value = option.value;
    element.textContent = option.label;
    select.appendChild(element);
  });

  if (options.some((option) => String(option.value) === current)) {
    select.value = current;
  }
}

function fixedOptions(values) {
  return values.map((value) => ({ value, label: value }));
}

function uniqueSuggestions(values) {
  return [...new Set(values
    .filter((value) => value !== undefined && value !== null && String(value).trim() !== "")
    .map((value) => String(value)))]
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));
}

function labeledSuggestions(records, valueKey, labelKey = "name") {
  return records
    .filter((record) => record[valueKey] !== undefined && record[valueKey] !== null)
    .map((record) => ({
      value: String(record[valueKey]),
      label: record[labelKey] ? String(record[labelKey]) : String(record[valueKey])
    }));
}

function suggestionOptions(values) {
  if (values.some((item) => item && typeof item === "object")) return values;
  return uniqueSuggestions(values).map((value) => ({ value, label: value }));
}

function recordsToSuggestions(records, extraValues = []) {
  return suggestionOptions([
    ...records.flatMap((record) => Object.values(record)),
    ...extraValues
  ]);
}

function sectionFromTitle(title) {
  const text = title.toLowerCase();
  if (text.includes("gym schedule")) return "gymSchedule";
  if (text.includes("subscription")) return "subscription";
  if (text.includes("match") || text.includes("tournament")) return "competition";
  if (text.includes("payment")) return "payment";
  if (text.includes("report")) return "report";
  if (text.includes("evaluation")) return "evaluation";
  if (text.includes("booking")) return "booking";
  if (text.includes("branch")) return "branch";
  if (text.includes("member")) return "member";
  if (text.includes("sport")) return "sport";
  if (text.includes("team")) return "team";
  if (text.includes("club")) return "club";
  return "";
}

function fieldSuggestionValues(section, fieldName) {
  const sectionSuggestions = {
    branch: {
      name: branches.map((branch) => branch.name),
      manager: clubManagers.map((manager) => manager.manager),
      location: branches.map((branch) => branch.location),
      sports: branches.map((branch) => branch.sports)
    },
    member: {
      id: members.map((member) => member.id),
      name: members.map((member) => member.name),
      phone: members.map((member) => member.phone),
      numberOfChildren: members.map((member) => member.numberOfChildren)
    },
    sport: {
      id: sports.map((sport) => sport.id),
      name: sports.map((sport) => sport.name),
      numberOfTeams: sports.map((sport) => sport.numberOfTeams)
    },
    team: {
      id: teams.map((team) => team.id),
      name: teams.map((team) => team.name),
      sport: sports.map((sport) => sport.name),
      branch: branches.map((branch) => branch.name),
      memberIds: teams.map((team) => team.memberIds.join(", "))
    },
    gymSchedule: {
      audience: gymSchedules.map((slot) => slot.audience),
      status: gymSchedules.map((slot) => slot.status)
    },
    subscription: {
      ownerId: [...labeledSuggestions(members, "id"), ...labeledSuggestions(teams, "id")],
      plan: [
        ...sports.flatMap((sport) => [
          subscriptionPlanName(sport.name, "Member"),
          subscriptionPlanName(sport.name, "Team")
        ]),
        ...subscriptions.map((subscription) => subscription.plan)
      ]
    },
    competition: {
      name: competitions.map((competition) => competition.name),
      status: competitions.map((competition) => competition.status)
    },
    payment: {
      ownerId: [...labeledSuggestions(members, "id"), ...labeledSuggestions(teams, "id")],
      item: [
        "Court Booking",
        "Tournament Entry",
        ...subscriptions.map((subscription) => subscriptionPaymentItem(subscription)),
        ...payments.map((payment) => payment.item)
      ],
      amount: payments.map((payment) => payment.amount)
    },
    report: {
      metric: reports.map((report) => report.metric),
      value: reports.map((report) => report.value),
      insight: reports.map((report) => report.insight)
    },
    evaluation: {
      playerOrTeam: [
        ...members.map((member) => member.name),
        ...teams.map((team) => team.name),
        ...evaluations.map((evaluation) => evaluation.playerOrTeam)
      ],
      score: evaluations.map((evaluation) => evaluation.score),
      notes: evaluations.map((evaluation) => evaluation.notes)
    },
    booking: {
      duration: Object.values(bookingRules).flatMap((rule) => rule.durations),
      court: Object.values(bookingRules).flatMap((rule) => rule.courts),
      ownerId: [...labeledSuggestions(members, "id"), ...labeledSuggestions(teams, "id")]
    }
  };

  const commonByField = {
    sport: sports.map((sport) => sport.name),
    branch: branches.map((branch) => branch.name),
    status: sectionSuggestions[section]?.status || []
  };

  return sectionSuggestions[section]?.[fieldName] || commonByField[fieldName] || [];
}

function getFieldSuggestions(field, section) {
  return suggestionOptions(fieldSuggestionValues(section, field.name));
}

function addDatalist(input, suggestions, idPrefix) {
  const options = suggestions || [];
  if (options.length === 0) return;

  const list = document.createElement("datalist");
  list.id = `${idPrefix}-${input.name}`;
  options.forEach((suggestion) => {
    const option = document.createElement("option");
    option.value = suggestion.value;
    if (suggestion.label && suggestion.label !== suggestion.value) {
      option.label = suggestion.label;
    }
    list.appendChild(option);
  });
  input.setAttribute("list", list.id);
  input.after(list);
}

function sportOptions() {
  return sports.map((sport) => ({ value: sport.name, label: sport.name }));
}

function branchOptions() {
  return branches.map((branch) => ({ value: branch.name, label: branch.name }));
}

function resolveOwner(ownerType, ownerId) {
  const source = ownerType === "Team" ? teams : members;
  return source.find((item) => item.id === ownerId);
}

function priceTable(memberPrices, teamPrices) {
  return {
    Member: Object.fromEntries(SUBSCRIPTION_PERIODS.map((period, index) => [period, memberPrices[index]])),
    Team: Object.fromEntries(SUBSCRIPTION_PERIODS.map((period, index) => [period, teamPrices[index]]))
  };
}

function subscriptionPrice(sportName = "Fitness", ownerType = "Member", period = "1 Month") {
  const sportPricing = subscriptionPrices[sportName] || subscriptionPrices.Fitness;
  const ownerPricing = sportPricing[ownerType] || sportPricing.Member;
  return ownerPricing[period] || ownerPricing["1 Month"];
}

function subscriptionPlanName(sportName = "Fitness", ownerType = "Member") {
  return `${sportName} ${ownerType} Subscription`;
}

function inferSubscriptionSport(subscription) {
  const owner = resolveOwner(subscription.ownerType, Number(subscription.ownerId));
  if (subscription.ownerType === "Team" && owner && owner.sport) return owner.sport;

  const planText = String(subscription.plan || "").toLowerCase();
  const sport = sports.find((item) => planText.includes(item.name.toLowerCase()));
  if (sport) return sport.name;
  if (planText.includes("gym")) return "Fitness";
  if (planText.includes("court")) return "Tennis";
  return "Fitness";
}

function subscriptionPaymentItem(subscription) {
  return `${subscription.sport || "Sport"} ${subscription.ownerType || "Member"} Subscription (${subscription.period || "1 Month"})`;
}

function findSubscriptionPayment(subscription) {
  return payments.find((payment) => payment.subscriptionId === subscription.id) || payments.find((payment) =>
    !payment.subscriptionId &&
    payment.ownerType === subscription.ownerType &&
    Number(payment.ownerId) === Number(subscription.ownerId) &&
    String(payment.item || "").toLowerCase().includes("subscription")
  );
}

function syncSubscriptionPayment(subscription) {
  if (subscription.paymentStatus !== "Paid") {
    removeMatching(payments, (payment) => payment.subscriptionId === subscription.id);
    return;
  }

  const existing = findSubscriptionPayment(subscription);
  const payment = {
    id: existing ? existing.id : Date.now() + payments.length,
    subscriptionId: subscription.id,
    ownerType: subscription.ownerType,
    ownerId: subscription.ownerId,
    ownerName: subscription.ownerName,
    item: subscriptionPaymentItem(subscription),
    amount: subscriptionPrice(subscription.sport, subscription.ownerType, subscription.period),
    dueDate: subscription.renewalDate || todayDate(),
    method: subscription.paymentMethod,
    status: "Paid"
  };

  if (existing) {
    payments[payments.indexOf(existing)] = payment;
  } else {
    payments.push(payment);
  }
}

function sportRequiresTeam(sportName) {
  return Boolean(bookingRules[sportName] && bookingRules[sportName].teamRequired);
}

function teamsForSport(sportName) {
  const sportTeams = teams.filter((team) => team.sport === sportName);
  return sportTeams.length > 0 ? sportTeams : teams;
}

function ownerMatchesRequiredSport(booking) {
  if (!sportRequiresTeam(booking.sport)) return true;
  const team = teams.find((item) => item.id === Number(booking.ownerId));
  return Boolean(team && team.sport === booking.sport);
}

function bookingBlockedReason(ownerType, ownerId, sportName) {
  if (ownerType === "Team") {
    const team = teams.find((item) => item.id === ownerId);
    if (!team) return "Choose a valid team before booking.";

    const teamSubscription = activeSubscriptionForBooking("Team", ownerId, sportName);
    if (!teamSubscription) {
      return `${team.name} needs a paid active ${sportName} subscription before booking.`;
    }

    const teamBlockedSubscription = blockedSubscriptionForOwner("Team", ownerId);
    if (teamBlockedSubscription) {
      return `${team.name} cannot book because its subscription is ${teamBlockedSubscription.status}.`;
    }

    const blockedMembers = team.memberIds
      .map((memberId) => members.find((member) => member.id === memberId))
      .filter((member) => member && blockedSubscriptionForOwner("Member", member.id));
    if (blockedMembers.length > 0) {
      return `${team.name} cannot book because ${blockedMembers.map((member) => member.name).join(", ")} has an expired or renewal-due subscription.`;
    }

    const pendingMembers = team.memberIds
      .map((memberId) => members.find((member) => member.id === memberId))
      .filter((member) => member && ownerHasPendingPayment("Member", member.id));
    if (ownerHasPendingPayment("Team", ownerId)) {
      return `${team.name} has a pending team payment and cannot book yet.`;
    }
    if (pendingMembers.length > 0) {
      return `${team.name} cannot book because ${pendingMembers.map((member) => member.name).join(", ")} has pending payment.`;
    }
    return "";
  }

  const member = members.find((item) => item.id === ownerId);
  if (!member) return "Choose a valid member before booking.";
  const memberSubscription = activeSubscriptionForBooking("Member", ownerId, sportName);
  if (!memberSubscription) {
    return `${member.name} needs a paid active ${sportName} subscription before booking.`;
  }

  const blockedSubscription = blockedSubscriptionForOwner("Member", ownerId);
  if (blockedSubscription) {
    return `${member.name} cannot book because the subscription is ${blockedSubscription.status}.`;
  }
  if (ownerHasPendingPayment("Member", ownerId)) {
    return `${member.name} has a pending payment and cannot book yet.`;
  }
  return "";
}

function activeSubscriptionForBooking(ownerType, ownerId, sportName) {
  return subscriptions.find((subscription) =>
    subscription.ownerType === ownerType &&
    Number(subscription.ownerId) === Number(ownerId) &&
    subscription.sport === sportName &&
    subscription.status === "Active" &&
    subscription.paymentStatus === "Paid" &&
    SUBSCRIPTION_PERIODS.includes(subscription.period)
  );
}

function consumeOneSessionSubscription(booking) {
  const subscription = activeSubscriptionForBooking(booking.ownerType, booking.ownerId, booking.sport);
  if (!subscription || subscription.period !== "Per Session") return null;

  subscription.status = "Expired";
  subscription.usedBookingId = booking.id;
  return subscription;
}

function isBlockedSubscription(subscription) {
  return ["Expired", "Renewal Due"].includes(subscription.status);
}

function blockedSubscriptionForOwner(ownerType, ownerId) {
  return subscriptions.find((subscription) =>
    subscription.ownerType === ownerType &&
    Number(subscription.ownerId) === Number(ownerId) &&
    isBlockedSubscription(subscription)
  );
}

function bookingMatchesOwner(booking, ownerType, ownerId) {
  if (booking.ownerType === ownerType && Number(booking.ownerId) === Number(ownerId)) return true;
  if (ownerType === "Member" && booking.ownerType === "Team") {
    const team = teams.find((item) => item.id === Number(booking.ownerId));
    return Boolean(team && team.memberIds.includes(Number(ownerId)));
  }
  return false;
}

function pruneBookingsForBlockedSubscription(subscription) {
  if (!isBlockedSubscription(subscription)) return 0;
  const before = bookings.length;
  removeMatching(bookings, (booking) =>
    booking.id !== subscription.usedBookingId &&
    bookingMatchesOwner(booking, subscription.ownerType, subscription.ownerId)
  );
  return before - bookings.length;
}

function pruneBookingsForBlockedSubscriptions() {
  let removed = 0;
  subscriptions.forEach((subscription) => {
    removed += pruneBookingsForBlockedSubscription(subscription);
  });
  return removed;
}

function ownerHasPendingPayment(ownerType, ownerId) {
  return payments.some((payment) =>
    payment.ownerType === ownerType &&
    Number(payment.ownerId) === Number(ownerId) &&
    payment.status === "Pending"
  ) || subscriptions.some((subscription) =>
    subscription.ownerType === ownerType &&
    Number(subscription.ownerId) === Number(ownerId) &&
    subscription.paymentStatus === "Pending"
  );
}

function addClickHandler(id, handler) {
  const element = document.getElementById(id);
  if (element) element.addEventListener("click", handler);
}

function addSearchHandlers(moduleName, searchButtonId, showAllButtonId, promptLabel, source, renderFunction, extraSuggestions = []) {
  addClickHandler(searchButtonId, () => {
    openSearchForm(`Search ${moduleName}`, promptLabel, (term) => {
      const results = source.filter((item) => matchesSearch(item, term));
      renderFunction(results);
      writeFilteredMessage(moduleName, results.length);
    }, recordsToSuggestions(source, extraSuggestions));
  });

  addClickHandler(showAllButtonId, () => {
    renderFunction();
    writeMessage(`Showing all ${moduleName.toLowerCase()} records.`);
  });
}

function timeOptions() {
  const times = [];
  for (let hour = 8; hour <= 22; hour += 1) {
    times.push(`${String(hour).padStart(2, "0")}:00`);
  }
  return times;
}

function minutesFromTime(time) {
  const [hours, minutes] = time.split(":").map(Number);
  return hours * 60 + minutes;
}

function todayDate() {
  return new Date().toISOString().slice(0, 10);
}

function defaultBookingRule(sportName) {
  return {
    durations: [60],
    courts: [`${sportName} Court`],
    teamRequired: false
  };
}

function ensureBookingRuleForSport(sportName) {
  if (!sportName || bookingRules[sportName]) return;
  bookingRules[sportName] = defaultBookingRule(sportName);
}

function ensureBookingRulesForSports() {
  sports.forEach((sport) => ensureBookingRuleForSport(sport.name));
}

function renameBookingRule(oldName, newName) {
  if (!oldName || oldName === newName || !bookingRules[oldName]) return;
  bookingRules[newName] = bookingRules[oldName];
  delete bookingRules[oldName];
}

function bookingSportOptions() {
  ensureBookingRulesForSports();
  return sports.map((sport) => ({ value: sport.name, label: sport.name }));
}

function removeMatching(items, predicate) {
  for (let index = items.length - 1; index >= 0; index -= 1) {
    if (predicate(items[index])) {
      items.splice(index, 1);
    }
  }
}

function showConfirm(title, message) {
  if (!confirmDialog) return Promise.resolve(false);

  confirmTitle.textContent = title;
  confirmMessage.textContent = message;

  return new Promise((resolve) => {
    const handleClose = () => {
      confirmDialog.removeEventListener("close", handleClose);
      resolve(confirmDialog.returnValue === "confirm");
    };

    confirmDialog.addEventListener("close", handleClose);
    confirmDialog.returnValue = "";
    confirmDialog.showModal();
  });
}

function openForm(title, fields, onSave) {
  dialogTitle.textContent = title;
  dialogFields.innerHTML = "";
  const section = sectionFromTitle(title);
  const datalistPrefix = `suggestions-${section || title.replace(/\W+/g, "-").toLowerCase()}`;

  fields.forEach((field) => {
    const label = document.createElement("label");
    label.textContent = field.label;

    const input = field.type === "select" ? document.createElement("select") : document.createElement("input");
    input.name = field.name;
    input.required = true;

    if (field.type === "select") {
      fillSelect(input, field.options || []);
      input.value = field.value ?? "";
    } else {
      input.type = field.type;
      input.value = field.value ?? "";
    }

    label.appendChild(input);
    if (field.type !== "select") {
      addDatalist(input, field.suggestions || getFieldSuggestions(field, section), datalistPrefix);
    }
    dialogFields.appendChild(label);
  });

  dialogForm.onsubmit = (event) => {
    event.preventDefault();
    const formData = new FormData(dialogForm);
    const values = Object.fromEntries(formData.entries());
    onSave(values);
    dialog.close();
  };

  dialog.showModal();
}

function openSearchForm(title, label, onSearch, suggestions = []) {
  dialogTitle.textContent = title;
  dialogFields.innerHTML = "";

  const fieldLabel = document.createElement("label");
  fieldLabel.textContent = label;

  const input = document.createElement("input");
  input.name = "search";
  input.type = "text";
  input.required = true;

  fieldLabel.appendChild(input);
  addDatalist(input, suggestions, `search-suggestions-${sectionFromTitle(title) || title.replace(/\W+/g, "-").toLowerCase()}`);
  dialogFields.appendChild(fieldLabel);

  dialogForm.onsubmit = (event) => {
    event.preventDefault();
    const term = input.value.trim().toLowerCase();
    if (term) {
      onSearch(term);
    }
    dialog.close();
  };

  dialog.showModal();
  input.focus();
}

function writeFilteredMessage(moduleName, count) {
  if (count === 0) {
    writeMessage(`${moduleName} search: no matching records. Click Show All to restore the full table.`);
  } else {
    writeMessage(`${moduleName} search: showing ${count} matching record(s). Click Show All to restore the full table.`);
  }
}

function searchableText(item) {
  return Object.values(item).join(" ").toLowerCase();
}

function matchesSearch(item, term, extraText = "") {
  const query = term.trim().toLowerCase();
  const text = `${searchableText(item)} ${extraText}`.toLowerCase();

  if (/[0-9:.-]/.test(query)) {
    return text.includes(query);
  }

  const queryTokens = query.match(/[a-z]+/g) || [];
  const textTokens = text.match(/[a-z]+/g) || [];

  return queryTokens.every((queryToken) =>
    textTokens.some((textToken) => textToken.startsWith(queryToken))
  );
}

function teamNamesForSport(sportName) {
  return teams.filter((team) => team.sport === sportName).map((team) => team.name).join(", ");
}

function teamNamesForBranch(branchName) {
  return teams.filter((team) => team.branch === branchName).map((team) => team.name).join(", ");
}

function teamNamesForMember(memberId) {
  return teams.filter((team) => team.memberIds.includes(memberId)).map((team) => team.name).join(", ");
}

function memberNamesForTeam(team) {
  return team.memberIds.map((id) => {
    const member = members.find((item) => item.id === id);
    return member ? `${member.name} (${id})` : `Unknown (${id})`;
  }).join(", ");
}

function memberIdExists(memberId, currentIndex = null) {
  return members.some((member, index) => index !== currentIndex && member.id === memberId);
}

function saveData() {
  localStorage.setItem("guClubData", JSON.stringify({
    clubs,
    branches,
    sports,
    members,
    teams,
    bookings,
    gymSchedules,
    subscriptions,
    competitions,
    payments,
    reports,
    evaluations
  }));
}

function loadSavedData() {
  const saved = localStorage.getItem("guClubData");
  if (!saved) return;

  try {
    const data = JSON.parse(saved);
    replaceArray(clubs, data.clubs);
    replaceArray(branches, data.branches);
    replaceArray(sports, data.sports);
    replaceArray(members, data.members);
    replaceArray(teams, data.teams);
    replaceArray(bookings, data.bookings);
    replaceArray(gymSchedules, data.gymSchedules);
    replaceArray(subscriptions, data.subscriptions);
    replaceArray(competitions, data.competitions);
    replaceArray(payments, data.payments);
    replaceArray(reports, data.reports);
    replaceArray(evaluations, data.evaluations);
  } catch (error) {
    localStorage.removeItem("guClubData");
  }
}

function ensureRequiredData() {
  const guClub = clubs.find((club) => club.name === "GU Club");
  if (guClub) {
    guClub.manager = "Omar Hassan, Mona Ahmed, Youssef Adel, and Salma Tarek";
  }

  ensureRecord(clubManagers, "manager", {
    manager: "Omar Hassan",
    branches: "Male Dorms Branch",
    club: "GU Club"
  });
  ensureRecord(clubManagers, "manager", {
    manager: "Mona Ahmed",
    branches: "Female Dorms Branch",
    club: "GU Club"
  });
  ensureRecord(clubManagers, "manager", {
    manager: "Youssef Adel",
    branches: "Indoor Sports Hall Branch",
    club: "GU Club"
  });
  ensureRecord(clubManagers, "manager", {
    manager: "Salma Tarek",
    branches: "Outdoor Courts Branch",
    club: "GU Club"
  });
  setManagerBranch("Omar Hassan", "Male Dorms Branch");
  setManagerBranch("Mona Ahmed", "Female Dorms Branch");
  setManagerBranch("Youssef Adel", "Indoor Sports Hall Branch");
  setManagerBranch("Salma Tarek", "Outdoor Courts Branch");

  removeMatching(branches, (branch) => branch.name === "Building C Gym Branch");
  removeMatching(reports, (report) => (report.metric || "").toLowerCase().includes("attendance"));

  setBranchDetails("Male Dorms Branch", "Omar Hassan", "Weightlifting, Gym, Strength Training, Fitness");
  setBranchDetails("Female Dorms Branch", "Mona Ahmed", "Running Track, Gymnastics");

  if (!sports.some((sport) => sport.name === "Gymnastics")) {
    sports.push({ id: 106, name: "Gymnastics", numberOfTeams: 1 });
  }

  if (!teams.some((team) => team.name === "GU Gymnastics")) {
    teams.push({
      id: 206,
      name: "GU Gymnastics",
      sport: "Gymnastics",
      branch: "Female Dorms Branch",
      memberIds: [1188, 1277, 1120]
    });
  }

  ensureRecord(branches, "name", {
    name: "Indoor Sports Hall Branch",
    manager: "Youssef Adel",
    location: "Galala University indoor sports hall",
    sports: "Basketball, Volleyball, Handball, Table Tennis, Squash"
  });
  ensureRecord(branches, "name", {
    name: "Outdoor Courts Branch",
    manager: "Salma Tarek",
    location: "Galala University outdoor courts zone",
    sports: "Football, Padel, Tennis"
  });
  setBranchDetails("Indoor Sports Hall Branch", "Youssef Adel", "Basketball, Volleyball, Handball, Table Tennis, Squash");
  setBranchDetails("Outdoor Courts Branch", "Salma Tarek", "Football, Padel, Tennis");

  [
    { id: 107, name: "Volleyball", numberOfTeams: 2 },
    { id: 108, name: "Tennis", numberOfTeams: 2 },
    { id: 109, name: "Handball", numberOfTeams: 2 },
    { id: 110, name: "Table Tennis", numberOfTeams: 1 },
    { id: 111, name: "Squash", numberOfTeams: 1 },
    { id: 112, name: "Swimming", numberOfTeams: 1 },
    { id: 113, name: "Chess", numberOfTeams: 1 },
    { id: 114, name: "Esports", numberOfTeams: 1 },
    { id: 115, name: "Strength Training", numberOfTeams: 2 },
    { id: 116, name: "Fitness", numberOfTeams: 2 }
  ].forEach((sport) => ensureRecord(sports, "name", sport));
  ensureBookingRulesForSports();

  [
    { id: 202, name: "GU Falcons", sport: "Football", branch: "Outdoor Courts Branch", memberIds: [1234, 1199, 1218, 1290, 1241] },
    { id: 203, name: "GU Hoops", sport: "Basketball", branch: "Indoor Sports Hall Branch", memberIds: [1188, 1250, 1302, 1144] },
    { id: 204, name: "GU Padel Squad", sport: "Padel", branch: "Outdoor Courts Branch", memberIds: [1112, 1277, 1131, 1176] },
    { id: 207, name: "GU Spikers", sport: "Volleyball", branch: "Indoor Sports Hall Branch", memberIds: [1234, 1250, 1218, 1176] },
    { id: 208, name: "GU Aces", sport: "Tennis", branch: "Outdoor Courts Branch", memberIds: [1167, 1277] },
    { id: 209, name: "GU Handball", sport: "Handball", branch: "Indoor Sports Hall Branch", memberIds: [1290, 1241, 1284, 1263] },
    { id: 210, name: "GU Table Tennis", sport: "Table Tennis", branch: "Indoor Sports Hall Branch", memberIds: [1144, 1120] },
    { id: 211, name: "GU Squash", sport: "Squash", branch: "Indoor Sports Hall Branch", memberIds: [1105, 1155] }
  ].forEach((team) => upsertTeam(team));

  [
    { id: 901, branch: "Male Dorms Branch", sport: "Weightlifting", audience: "Girls", startTime: "11:00", endTime: "16:00", status: "Training" },
    { id: 902, branch: "Male Dorms Branch", sport: "Weightlifting", audience: "Staff", startTime: "16:00", endTime: "17:00", status: "Cleaning and organizing" },
    { id: 903, branch: "Male Dorms Branch", sport: "Weightlifting", audience: "Boys", startTime: "17:00", endTime: "23:00", status: "Training" }
  ].forEach((slot) => ensureRecord(gymSchedules, "startTime", slot));

  gymSchedules.forEach((slot) => {
    if (slot.branch === "Building C Gym Branch") slot.branch = "Male Dorms Branch";
    if (!slot.id) slot.id = Date.now() + Math.floor(Math.random() * 1000);
  });
  bookings.forEach(normalizeBookingOwner);
  subscriptions.forEach(normalizeSubscription);
  payments.forEach(normalizePayment);
  pruneBookingsForBlockedSubscriptions();
  ensureRecord(subscriptions, "id", {
    id: 404,
    ownerType: "Member",
    ownerId: 1234,
    ownerName: "Omar Khaled",
    sport: "Football",
    plan: "Single Training Session",
    period: "Per Session",
    amount: 120,
    renewalDate: todayDate(),
    paymentMethod: "Cash",
    paymentStatus: "Paid",
    status: "Active"
  });
  subscriptions.forEach(syncSubscriptionPayment);
  ensureRecord(reports, "metric", {
    metric: "Paid Subscriptions",
    value: String(subscriptions.filter((subscription) => subscription.paymentStatus === "Paid").length),
    insight: "Pending subscription payments block bookings."
  });

  saveData();
}

function ensureRecord(items, key, record) {
  if (!items.some((item) => item[key] === record[key])) {
    items.push(record);
  }
}

function setManagerBranch(managerName, branchName) {
  const row = clubManagers.find((item) => item.manager === managerName);
  if (row) row.branches = branchName;
}

function setBranchDetails(branchName, managerName, sportsText) {
  const branch = branches.find((item) => item.name === branchName);
  if (!branch) return;
  branch.manager = managerName;
  branch.sports = sportsText;
}

function upsertTeam(teamRecord) {
  const team = teams.find((item) => item.id === teamRecord.id || item.name === teamRecord.name);
  if (team) {
    team.name = teamRecord.name;
    team.sport = teamRecord.sport;
    team.branch = teamRecord.branch;
    team.memberIds = teamRecord.memberIds;
    return;
  }
  teams.push(teamRecord);
}

function normalizeBookingOwner(booking) {
  if (sportRequiresTeam(booking.sport) && !ownerMatchesRequiredSport(booking)) {
    const team = teamsForSport(booking.sport)[0];
    if (team) {
      booking.ownerType = "Team";
      booking.ownerId = team.id;
      booking.ownerName = team.name;
      return;
    }
  }

  if (booking.ownerType && booking.ownerId && booking.ownerName) return;
  booking.ownerType = sportRequiresTeam(booking.sport) ? "Team" : "Member";
  booking.ownerId = Number(booking.ownerId) || (booking.ownerType === "Team" ? teamsForSport(booking.sport)[0].id : members[0].id);
  const owner = resolveOwner(booking.ownerType, booking.ownerId) || (booking.ownerType === "Team" ? teamsForSport(booking.sport)[0] : members[0]);
  booking.ownerName = owner.name;
}

function normalizeSubscription(subscription) {
  if (!subscription.ownerType) {
    const member = members.find((item) => item.name === subscription.member) || members[0];
    subscription.ownerType = "Member";
    subscription.ownerId = member.id;
    subscription.ownerName = member.name;
  }
  subscription.ownerId = Number(subscription.ownerId);
  subscription.ownerName = subscription.ownerName || (resolveOwner(subscription.ownerType, subscription.ownerId) || {}).name || "";
  subscription.period = subscription.period || "1 Month";
  subscription.sport = subscription.sport || inferSubscriptionSport(subscription);
  subscription.plan = subscription.plan || subscriptionPlanName(subscription.sport, subscription.ownerType);
  subscription.amount = subscriptionPrice(subscription.sport, subscription.ownerType, subscription.period);
  subscription.paymentMethod = subscription.paymentMethod || "Cash";
  subscription.paymentStatus = subscription.paymentStatus || (subscription.status === "Renewal Due" ? "Pending" : "Paid");
}

function normalizePayment(payment) {
  if (!payment.ownerType) {
    const member = members.find((item) => item.name === payment.member) || members[0];
    payment.ownerType = "Member";
    payment.ownerId = member.id;
    payment.ownerName = member.name;
  }
  payment.ownerId = Number(payment.ownerId);
  payment.ownerName = payment.ownerName || (resolveOwner(payment.ownerType, payment.ownerId) || {}).name || "";
  payment.method = payment.method || "Cash";
}

function replaceArray(target, source) {
  if (Array.isArray(source)) {
    target.splice(0, target.length, ...source);
  }
}

function writeMessage(message) {
  messageBox.textContent = message;
  showToast(message);
}

function showToast(message) {
  if (!toastContainer) return;

  const toast = document.createElement("div");
  toast.className = "toast";
  toast.textContent = message;
  toastContainer.appendChild(toast);

  window.setTimeout(() => {
    toast.classList.add("toast-hide");
  }, 2400);

  window.setTimeout(() => {
    toast.remove();
  }, 3100);
}

function writeLoginError(message) {
  const oldError = document.querySelector(".login-error");
  if (oldError) oldError.remove();

  const error = document.createElement("strong");
  error.className = "login-error";
  error.textContent = message;
  loginForm.appendChild(error);
}
