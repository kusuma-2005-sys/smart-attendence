 let records = JSON.parse(localStorage.getItem("attendance")) || [];

displayAttendance();

function markAttendance() {
    const studentName = document.getElementById("studentName").value;

    if (studentName === "") {
        alert("Please enter the student name.");
        return;
    }

    const now = new Date();

    const attendance = {
        name: studentName,
        date: now.toLocaleDateString(),
        time: now.toLocaleTimeString()
    };

    records.push(attendance);

    localStorage.setItem("attendance", JSON.stringify(records));

    document.getElementById("studentName").value = "";

    displayAttendance();
}

function displayAttendance() {
    const attendanceList = document.getElementById("attendanceList");

    attendanceList.innerHTML = "";

    records.forEach(record => {
        attendanceList.innerHTML += `
            <tr>
                <td>${record.name}</td>
                <td>${record.date}</td>
                <td>${record.time}</td>
            </tr>
        `;
    });
}