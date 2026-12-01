document.addEventListener("DOMContentLoaded", () => {
  //1. banner sliding-----------------------------------
  const imageList = [
    "url('img/banner1.jpg')",
    "url('img/banner2.jpg')",
    "url('img/banner3.jpg')",
  ];

  let currentIndex = 0;
  const bannerImg = document.getElementById("banner");
  const bgFront = document.getElementById("bg-front");
  const bgBack = document.getElementById("bg-back");
  bgFront.style.backgroundImage = imageList[currentIndex];

  function changeImage() {
    let nextIndex = (currentIndex + 1) % imageList.length;
    bgBack.style.backgroundImage = imageList[nextIndex];

    bgFront.style.opacity = 0;
    setTimeout(() => {
      bgFront.style.backgroundImage = imageList[nextIndex];
      bgFront.style.opacity = 1;
      currentIndex = nextIndex;
    }, 1000);
  }
  setInterval(changeImage, 5000);

  let productsArray = [];
  let productTypesArray = [];
  //เรียกใช้ฟังก์ชันดึงข้อมูล
  loadProductsFromDB();
  loadProductTypesFromDB();

  const searchBtn = document.getElementById("searchBtn");
  const productTypes = document.getElementById("productTypes");

  searchBtn.addEventListener("click", () => {
    const keyword = document.getElementById("keyword").value;
    searchInArray(keyword);
  });

  productTypes.addEventListener("change", () => {
    const keyword = productTypes.value;
    searchInArray(keyword);
  });
});

//2.ฟังก์ชันดึงข้อมูลสินค้าจาก PHP มาเก็บลงใน productsArray
async function loadProductsFromDB() {
  try {
    // เรียกไปยังไฟล์ API PHP
    const response = await fetch("php/get_product.php");

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    // แปลงข้อมูล JSON ที่ได้ให้กลายเป็น JavaScript Array
    const data = await response.json();

    // ตรวจสอบว่ามี Error ส่งมาจาก PHP หรือไม่
    if (data.error) {
      console.error("Database Error:", data.error);
      return;
    }

    // นำข้อมูลเก็บเข้าตัวแปร Array หลัก
    productsArray = data;

    // ทดสอบแสดงผลใน Console
    console.log("ดึงข้อมูลสำเร็จ! จำนวนสินค้า:", productsArray.length);
    console.log("ข้อมูลใน Array:", productsArray);

    // เรียกฟังก์ชันแสดงผลบนหน้าเว็บ (Render)
    renderProducts(productsArray);
  } catch (error) {
    console.error("เกิดข้อผิดพลาดในการดึงข้อมูล:", error);
  }
}

// 3. ฟังก์ชันนำข้อมูลจาก productsArray ไปแสดงผลบนหน้า HTML
function renderProducts(items) {
  const productGrid = document.getElementById("productGrid");
  if (!productGrid) return;

  if (items.length === 0) {
    productGrid.innerHTML = "<p>ไม่พบรายการสินค้า</p>";
    return;
  }

  // วนลูปข้อมูลจาก Array มาสร้างการ์ดสินค้า
  productGrid.innerHTML = items
    .map(
      (p) => `
  <div class="product-card">
    <img src="${p.Product_picture}" alt="${p.Product_id}">
    <div class="info">
      <h4>รหัสสินค้า : ${p.Product_id}</h4>
      <p><label>Type : </label>${p.Type_name}</p>
      <p><label>Name : </label>${p.Product_name.substring(0, 15)}...</p>
      <p><label>Price : </label>${p.Product_price} บาท</p>
      <p><label>Stock-in : </label>${p.Product_count} items</p>
    </div>
  </div>
`,
    )
    .join("");
}

//4.ฟังก์ชันดึงข้อมูลประเภทสินค้าจาก PHP มาเก็บลงใน productTypesArray
async function loadProductTypesFromDB() {
  try {
    // เรียกไปยังไฟล์ API PHP
    const response = await fetch("php/get_productType.php");

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    // แปลงข้อมูล JSON ที่ได้ให้กลายเป็น JavaScript Array
    const data = await response.json();

    // ตรวจสอบว่ามี Error ส่งมาจาก PHP หรือไม่
    if (data.error) {
      console.error("Database Error:", data.error);
      return;
    }

    // นำข้อมูลเก็บเข้าตัวแปร Array หลัก
    productTypesArray = data;

    // ทดสอบแสดงผลใน Console
    console.log("ดึงข้อมูลสำเร็จ! จำนวนสินค้า:", productTypesArray.length);
    console.log("ข้อมูลใน Array:", productTypesArray);

    // เรียกฟังก์ชันแสดงผลบนหน้าเว็บ (Render)
    renderProductTypes(productTypesArray);
  } catch (error) {
    console.error("เกิดข้อผิดพลาดในการดึงข้อมูล:", error);
  }
}

// 5. ฟังก์ชันนำข้อมูลจาก productTypesArray ไปแสดงผลบนประเภทสินค้าใน select tag
function renderProductTypes(items) {
  const productTypes = document.getElementById("productTypes");
  if (!productTypes) return;

  // วนลูปข้อมูลจาก Array มาสร้างรายการประเภทสินค้า

  productTypes.innerHTML =
    items
      .map((p) => `<option value="${p.Type_id}">${p.Type_name}</option>`)
      .join("") + `<option value="" selected>ทุกประเภทสินค้า</option>`;
}

//6. ตัวอย่างฟังก์ชันค้นหาจาก Array โดยตรง
function searchInArray(tsearch) {
  console.log(tsearch);
  const term = tsearch.toLowerCase().trim();
  const filteredArray = productsArray.filter(
    (item) =>
      item.Product_id.toLowerCase().includes(term) ||
      item.Product_name.toLowerCase().includes(term) ||
      item.Product_type.toLowerCase().includes(term),
  );
  renderProducts(filteredArray);
}

// menu of Mobile responsive
function menuClick() {
  let mobileMenu = document.getElementById("mobileList");
  if (mobileMenu.style.display == "none") {
    mobileMenu.style.display = "block";
  } else {
    mobileMenu.style.display = "none";
  }
}
