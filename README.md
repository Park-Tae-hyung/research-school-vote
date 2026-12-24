# 연구학교 무기명 찬반 투표

- `index.html`: 선생님 투표 화면 (QR코드로만 접속)
- `host.html`: 진행자 화면 (QR 표시, 시작, 마감, 결과)

GitHub Pages로 화면을 열고, 집계는 Supabase에서 합니다.
이름·선택 시각·개별 표는 저장하지 않고 찬성과 반대의 합계만 셉니다.
한 번만 쓸 수 있는 투표 코드로 1인 1표를 지킵니다. 코드의 해시와 사용 여부만 저장하며, 어느 쪽에 투표했는지는 함께 저장하지 않습니다.
마감하면 투표에 쓴 주소에서 누구나 같은 결과를 봅니다.

QR 생성: [qrcode-generator](https://github.com/kazuhikoarase/qrcode-generator) (MIT)
