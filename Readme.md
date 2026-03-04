# React ↔ Flutter WebView Bridge Example

ຕົວຢ່າງການສ້າງການເຊື່ອມຕໍ່ລະຫວ່າງ React.js ແລະ Flutter ຜ່ານ WebView ພ້ອມທັງລະບົບ Navigation ຫຼາຍໜ້າ.
This project demonstrates communication between a React.js web app and a Flutter mobile app using WebView, including multi-tab navigation.

## ໂຄງສ້າງໂຄງການ (Project Structure)

- **`/app`**: Flutter Mobile Application (iOS & Android).
- **`/web`**: React.js Web Application (Vite + TS).

## ການຕັ້ງຄ່າ ແລະ ການລັນ (Setup & Running)

### 1. ສ່ວນຂອງ Web (React.js)
ເຂົ້າໄປໃນ Folder `web` ແລະ ຕິດຕັ້ງ Dependencies:
```bash
cd web
pnpm install
pnpm run dev
```
*ໝາຍເຫດ: ໃຫ້ເບິ່ງ IP Address ທີ່ໄດ້ຈາກການລັນ (ເຊັ່ນ: `http://192.168.1.35:5173`) ເພື່ອໄປຕັ້ງຄ່າໃນ Flutter.*

### 2. ສ່ວນຂອງ Flutter (Mobile App)
ເຂົ້າໄປໃນ Folder `app` ແລະ ຕິດຕັ້ງ Dependencies:
```bash
cd app
flutter pub get
```

#### ການຕັ້ງຄ່າ URL (Configuring URL):
ເປີດໄຟລ໌ `lib/pages/webview_bridge_page.dart` ແລະ ປ່ຽນ URL ໃຫ້ກົງກັບ Web ທີ່ລັນຢູ່:
- **Simulator/Emulator**: ລະບົບຈະຈັດການໃຫ້ອັດຕະໂນມັດ (`localhost` ສໍາລັບ iOS ແລະ `10.0.2.2` ສໍາລັບ Android).
- **Real Device**: ໃຫ້ປ່ຽນ `_baseUrl` ເປັນ IP ຂອງຄອມພິວເຕີທ່ານ.

ລັນແອັບ Flutter:
```bash
flutter run
```

## ວິທີການໃຊ້ງານ (Usage)

### 1. ການສື່ສານ (Communication)
- **Web ➔ Flutter**: ກົດປຸ່ມ "Send to Flutter" ໃນໜ້າ Web ເພື່ອສົ່ງຂໍ້ຄວາມຫາແອັບ Flutter (ຈະສະແດງເປັນ SnackBar).
- **Flutter ➔ Web**: ກົດປຸ່ມ "Send to React" (FAB) ໃນແອັບ Flutter ເພື່ອສົ່ງຂໍ້ຄວາມຫາໜ້າ Web.

### 2. ການນຳໃຊ້ Navigation
- ໃຊ້ແຖບ **Bottom Navigation Bar** ດ້ານລຸ່ມເພື່ອປ່ຽນລະຫວ່າງ:
    - **Home**: ໜ້າ React Bridge ທີ່ສື່ສານກັນໄດ້.
    - **Google**: ຄົ້ນຫາຂໍ້ມູນຜ່ານ Google.
    - **YouTube**: ເບິ່ງວິດີໂອຜ່ານ YouTube.
    - **ODSC**: ເຂົ້າເຖິງເວັບໄຊບໍລິການພາກລັດ (odsc.gov.la).

## ຄຸນສົມບັດເດັ່ນ (Features)
- ✅ **JavaScript Bridge**: ສື່ສານຂໍ້ມູນໄປ-ມາລະຫວ່າງ Native ແລະ Web.
- ✅ **Clean Architecture**: ແຍກໄຟລ໌ logic ແລະ UI ອອກຈາກກັນ (`app.dart`, `webview_bridge_page.dart`).
- ✅ **Multi-Platform Ready**: ຮອງຮັບທັງ Android (Cleartext Traffic enabled) ແລະ iOS (ATS configurations).
- ✅ **Multi-Tabs Navigation**: ຮອງຮັບການເປີດຫຼາຍເວັບໄຊພາຍໃນແອັບດຽວ.
