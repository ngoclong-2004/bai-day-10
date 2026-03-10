const prompt = require("prompt-sync")();

let employees = [];

while (true) {
    console.log("\n===== MENU QUẢN LÝ NHÂN VIÊN =====");
    console.log("1. Thêm nhân viên");
    console.log("2. In danh sách nhân viên");
    console.log("3. Tìm nhân viên theo ID");
    console.log("4. Tìm nhân viên theo tên");
    console.log("5. Sửa thông tin nhân viên");
    console.log("6. Tìm kiếm tương đối (includes)");
    console.log("0. Thoát");

    let choice = prompt("Chọn chức năng: ");

    switch (choice) {

        case "1":
            let id = prompt("Nhập ID: ");
            let name = prompt("Nhập tên: ");
            let age = prompt("Nhập tuổi: ");
            let position = prompt("Nhập chức vụ: ");

            employees.push({
                id: id,
                name: name,
                age: age,
                position: position
            });

            console.log("Đã thêm nhân viên!");
            break;

        case "2":
            console.log("\nDanh sách nhân viên:");
            console.table(employees);
            break;

        case "3":
            let searchID = prompt("Nhập ID cần tìm: ");

            let emp = employees.find(e => e.id === searchID);

            if (emp) {
                console.log("Nhân viên tìm thấy:", emp);
            } else {
                console.log("Không tìm thấy!");
            }
            break;

        case "4":
            let searchName = prompt("Nhập tên cần tìm: ");

            let resultName = employees.filter(e =>
                e.name.toLowerCase() === searchName.toLowerCase()
            );

            console.table(resultName);
            break;

        case "5":
            let editID = prompt("Nhập ID nhân viên cần sửa: ");

            let index = employees.findIndex(e => e.id === editID);

            if (index !== -1) {

                employees[index].name = prompt("Tên mới: ");
                employees[index].age = prompt("Tuổi mới: ");
                employees[index].position = prompt("Chức vụ mới: ");

                console.log("Đã cập nhật!");
            } else {
                console.log("Không tìm thấy nhân viên!");
            }

            break;

        case "6":
            let keyword = prompt("Nhập từ khóa tìm kiếm: ");

            let result = employees.filter(e =>
                e.name.toLowerCase().includes(keyword.toLowerCase())
            );

            console.table(result);
            break;

        case "0":
            console.log("Thoát chương trình!");
            process.exit();

        default:
            console.log("Lựa chọn không hợp lệ!");
    }
}
