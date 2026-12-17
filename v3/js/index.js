//กำหนดการทำงานเมื่อเว็บโหลดและถูกสร้าง DOM เสร็จสมบูรณ์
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

  //2. ส่วนงานเรียกใช้ข้อมูล และแสดงข้อมูลสินค้าขายดี
  let goodProductsArray = [];
  //เรียกใช้ฟังก์ชันดึงข้อมูล
  loadGoodProductsFromDB();

  //3. ส่วนงานเรียกใช้ข้อมูล และแสดงตัวเลือกประเภทสินค้า
  let productTypesArray = [];
  //เรียกใช้ฟังก์ชันดึงข้อมูล
  loadProductTypesFromDB();

  //4. ส่วนงานเรียกใช้ข้อมูล และแสดงข้อมูลสินค้าทั้งหมด
  let productsArray = [];
  //เรียกใช้ฟังก์ชันดึงข้อมูล
  loadProductsFromDB();

  //5. ส่วนค้นหาสินค้าตาม คำค้น และ เลือกประเภทสินค้า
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

// ฟังก์ชันทำงาน
// 2.1 โหลดข้อมูลสินค้าขายดีจากฐานข้อมูล -> Array
function loadGoodProductsFromDB() {
  fetch("php/get_goodProducts.php")
    .then((response) => response.json())
    .then((data) => {
      if (data.error) {
        console.error("Database Error:", data.error);
        return;
      }
      goodProductsArray = data;
      renderGoodProducts(goodProductsArray);
    })
    .catch((error) => {
      // ดักจับ Error ทั้งหมดที่เกิดขึ้นในกระบวนการ fetch และ then
      console.error("เกิดข้อผิดพลาดในการดึงข้อมูล:", error);
    });
}

// // 2.2 แสดงสินค้าขายดีจาก Array -> Select Tag
function renderGoodProducts(items) {
  const goodProducts = document.getElementById("best-selling");
  if (!goodProducts) return;

  // วนลูปข้อมูลจาก Array มาสร้างรายการสินค้าขายดี
  if (items.length === 0) {
    goodProducts.innerHTML = "<p>ไม่พบรายการสินค้าขายดี</p>";
    return;
  }

  // วนลูปข้อมูลจาก Array มาสร้างการ์ดสินค้า
  goodProducts.innerHTML = items
    .map(
      (p) => `<div class="card">
    <img src="${p.Product_picture}" alt="${p.Product_id}">
    <p>${p.Product_price} บาท</p>
  </div>
`,
    )
    .join("");
}

// 3.1 โหลดข้อมูลประเภทสินค้าจากฐานข้อมูล
function loadProductTypesFromDB() {
  fetch("php/get_productType.php")
    .then((response) => {
      if (response.status !== 200) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      return response.json();
    })
    .then((data) => {
      if (data.error) {
        console.error("Database Error:", data.error);
        return;
      }
      productTypesArray = data;

      console.log(
        "โหลดประเภทสินค้าสำเร็จ! จำนวนประเภท:",
        productTypesArray.length,
      );
      console.log("ข้อมูลประเภทใน Array:", productTypesArray);

      renderProductTypes(productTypesArray);
    })
    .catch((error) => {
      // ดักจับ Error ทั้งหมดที่เกิดขึ้นในกระบวนการ fetch และ then
      console.error("เกิดข้อผิดพลาดในการดึงข้อมูล:", error);
    });
}

// 3.2 ฟังก์ชันนำข้อมูลจาก productTypesArray ไปแสดงผลบนประเภทสินค้าใน Select Tag
function renderProductTypes(items) {
  const productTypes = document.getElementById("productTypes");
  if (!productTypes) return;

  // วนลูปข้อมูลจาก Array มาสร้างรายการประเภทสินค้า

  productTypes.innerHTML =
    items
      .map((p) => `<option value="${p.Type_id}">${p.Type_name}</option>`)
      .join("") + `<option value="" selected>ทุกประเภทสินค้า</option>`;
}

// 4.1 โหลดข้อมูลสินค้าทั้งหมดจากฐานข้อมูล
function loadProductsFromDB() {
  fetch("php/get_product.php")
    .then((response) => {
      if (response.status !== 200) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      return response.json();
    })
    .then((data) => {
      productsArray = data;
      renderProducts(productsArray);
    })
    .catch((error) => {
      // ดักจับ Error ทั้งหมดที่เกิดขึ้นในกระบวนการ fetch และ then
      console.error("เกิดข้อผิดพลาดในการดึงข้อมูล:", error);
    });
}

// 4.2 ฟังก์ชันนำข้อมูลจาก productsArray ไปแสดงผลบนหน้า HTML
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

//5. ตัวอย่างฟังก์ชันค้นหาจาก Array โดยตรง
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

// 6.menu of Mobile responsive
function menuClick() {
  let mobileMenu = document.getElementById("mobileList");
  if (mobileMenu.style.display == "none") {
    mobileMenu.style.display = "block";
  } else {
    mobileMenu.style.display = "none";
  }
}
