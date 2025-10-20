const API_URL = "https://api.escuelajs.co/api/v1/products"; //setup fakestore API

$(document).ready(function () {

    const productList = $("#productList")
    const empty = $("#empty")//create object by ID
    const categorySelect = $("#categorySelect");
    const priceMin = $("#priceMin");
    const priceMax = $("#priceMax");
    const sortSelect = $("#sortSelect");

    let allProducts = []; // obtain al products

    fetchProducts();//load products


    const debouncedApply = debounce(applyFilters, 300);//devounce call applyFilters
    $("#searchInput, #priceMin, #priceMax").on("input", debouncedApply);
    function debounce(fn, delay) {
        let timeoutId;
        return function (...args) {
            clearTimeout(timeoutId);
            timeoutId = setTimeout(() => fn.apply(this, args), 300);
        }
    }//set devounce


    async function fetchProducts() { //define first progression
        try {
            $(productList).append("<p>Loading ...</p>")
            const res = await fetch(API_URL);
            allProducts = await res.json();

            allProducts.sort((a, b) => a.price - b.price)

            renderProducts(allProducts);
        } catch (error) {
            console.error("Error", error);
            $(productList).html("<p style='color:red;'>Failed to load products.</p>");
        }
    }

    $(categorySelect).on("change", applyFilters);//"change" is for change condition(<select>,<input>)
    //$(priceMin).on("input", applyFilters);//"input" is for change condition(<textarea>,<input>)
    //$(priceMax).on("input", applyFilters);//"input" is for change condition(<textarea>,<input>)
    //$("#searchInput").on("input", applyFilters);//"input" is for change condition(<select>,<input>)
    $(sortSelect).on("change", applyFilters);//"change" is for change condition(<select>,<input>


    function applyFilters() {
        let filtered = allProducts;
        const selectedCategory = $(categorySelect).val().toLowerCase();


        if (selectedCategory !== "all") {
            filtered = filtered.filter(p => p.category.name.toLowerCase() === selectedCategory);
        }


        const min = parseFloat($(priceMin).val());
        const max = parseFloat($(priceMax).val());
        if (!isNaN(min)) filtered = filtered.filter(p => p.price >= min);
        if (!isNaN(max)) filtered = filtered.filter(p => p.price <= max);


        const searchText = $("#searchInput").val().toLowerCase();
        if (searchText) {
            console.log(searchText)
            filtered = filtered.filter(p =>
                p.title.toLowerCase().includes(searchText) ||
                p.description.toLowerCase().includes(searchText)
            );
        }//search text



        const sortvalue = $(sortSelect).val() || "asc";
        if (sortvalue === "asc") {
            filtered.sort((a, b) => a.price - b.price)
        } else if (sortvalue === "desc") {
            filtered.sort((a, b) => b.price - a.price);
        }//sort by


        renderProducts(filtered);

    }





    function renderProducts(products) {
        $(productList).empty(); //initiate with empty 


        if (products.length === 0) {
            $(empty).removeClass("hidden");
            return;
        } else {
            $(empty).addClass("hidden")
        }//if no results


        products.forEach(p => {
            productList.append(`
        <div class="border rounded-lg p-4 w-[40%] h-[200px] bg-white shadow hover:shadow-lg transition duration-300
                flex flex-col items-start
                sm:flex-col sm:items-start
                md:flex-col md:items-start
                lg:flex-col lg:items-start">
      
        <h3 class="text-lg font-semibold mb-1">${p.title}</h3>
        <p class="text-gray-700 font-medium mb-1">$${p.price}</p>
        <p class="text-gray-500 text-sm">Category: ${p.category.name}</p>

    </div>
  `);
        });


    }

});//render product lists in the id="productLists"













$(document).ready(function () {
    $("#mobile-menu-button").click(function () {
        $("#mobile-menu").slideToggle();
    });
});// mobile menu toggle