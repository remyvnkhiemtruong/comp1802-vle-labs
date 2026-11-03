/* jQuery application for TechStore (Home, Product Catalog, Product Details) */
$(function () {
    function buildProductCard(p, showDesc) {
        var descHtml = showDesc ? '<p class="product-short">' + p.shortDesc + "</p>" : "";
        return (
            '<article class="product-card" style="display:none;">' +
                '<img src="' + p.image + '" alt="' + p.name + '">' +
                '<div class="product-body">' +
                    '<div class="product-category">' + p.category + "</div>" +
                    '<h3 class="product-title">' + p.name + "</h3>" +
                    descHtml +
                    '<div class="product-price">' + p.price + '<span class="product-old-price">' + p.oldPrice + "</span></div>" +
                    '<a href="product-detail.html?id=' + p.id + '" class="btn-detail">Read More</a>' +
                "</div>" +
            "</article>"
        );
    }

    // 1. Home page: render 3 featured products
    if ($("#featured-grid").length) {
        $.each(PRODUCTS.slice(0, 3), function (_, p) {
            $(buildProductCard(p, true)).appendTo("#featured-grid").fadeIn(300);
        });
    }

    // 2. Product list page (products.html)
    if ($("#product-list").length) {
        var params = new URLSearchParams(window.location.search);
        var currentCat = params.get("cat") || "";

        function renderProductList(cat, keyword) {
            var q = $.trim(keyword || "").toLowerCase();
            var filtered = $.grep(PRODUCTS, function (p) {
                var matchCat = !cat || p.category === cat;
                var matchKey = !q ||
                    p.name.toLowerCase().indexOf(q) !== -1 ||
                    p.shortDesc.toLowerCase().indexOf(q) !== -1 ||
                    p.category.toLowerCase().indexOf(q) !== -1;
                return matchCat && matchKey;
            });

            $("#list-heading").text(cat ? "Product Catalog — " + cat : "Product Catalog");
            $("#category-menu a").removeClass("active-cat").each(function () {
                if (($(this).attr("data-cat") || "") === cat) {
                    $(this).addClass("active-cat");
                }
            });

            var $list = $("#product-list").empty();
            if (filtered.length === 0) {
                $list.html('<p style="grid-column:1/-1; color:#64748b;">No matching products found.</p>');
                return;
            }
            $.each(filtered, function (_, p) {
                $(buildProductCard(p, true)).appendTo($list).fadeIn(220);
            });
        }

        renderProductList(currentCat, "");

        // Instant category filtering via jQuery without page reload
        $("#category-menu").on("click", "a", function (e) {
            e.preventDefault();
            currentCat = $(this).attr("data-cat") || "";
            renderProductList(currentCat, $("#product-search").val());
        });

        // Instant keyword search via jQuery
        $("#product-search").on("input", function () {
            renderProductList(currentCat, $(this).val());
        });
    }

    // 3. Product detail page (product-detail.html)
    if ($("#detail-root").length) {
        var dParams = new URLSearchParams(window.location.search);
        var id = parseInt(dParams.get("id"), 10) || 1;
        var product = $.grep(PRODUCTS, function (item) { return item.id === id; })[0] || PRODUCTS[0];

        document.title = product.name + " - Product Details";
        $("#bc-name").text(product.name);

        var specsRows = $.map(product.specs, function (row) {
            return "<tr><th>" + row[0] + "</th><td>" + row[1] + "</td></tr>";
        }).join("");

        var detailHtml =
            '<div class="detail-header">' +
                '<div class="detail-image">' +
                    '<img src="' + product.image + '" alt="' + product.name + '">' +
                "</div>" +
                '<div class="detail-summary">' +
                    '<div class="product-category">' + product.category + "</div>" +
                    "<h1>" + product.name + "</h1>" +
                    "<p>" + product.shortDesc + "</p>" +
                    '<div class="detail-price-box">' +
                        '<span class="price">' + product.price + "</span>" +
                        '<span class="product-old-price">' + product.oldPrice + "</span>" +
                        '<div style="font-size: 13px; color: #16a34a; margin-top: 4px;">&#10004; In Stock — Fast 24h Shipping</div>' +
                    "</div>" +
                    '<div class="detail-actions">' +
                        '<button type="button" class="btn-buy" id="btnBuyNow">Add to Cart</button>' +
                        '<a href="products.html" class="btn-back">&larr; Back to Products</a>' +
                    "</div>" +
                    '<div id="cartNotice" style="display:none; margin-top:12px; padding:10px 12px; border-radius:6px; background:#dcfce7; border:1px solid #86efac; color:#166534; font-size:14px;"></div>' +
                "</div>" +
            "</div>" +
            "<h3>Product Description</h3>" +
            "<p>" + product.fullDesc + "</p>" +
            "<h3>Technical Specifications</h3>" +
            '<table class="specs-table"><tbody>' + specsRows + "</tbody></table>";

        $("#detail-root").hide().html(detailHtml).fadeIn(300);

        var cartCount = 0;
        $("#detail-root").on("click", "#btnBuyNow", function () {
            cartCount += 1;
            $("#cartNotice")
                .stop(true, true)
                .html("Added <strong>" + product.name + "</strong> to your cart (Quantity: " + cartCount + ").")
                .slideDown(200);
        });

        var related = $.grep(PRODUCTS, function (item) { return item.id !== product.id; }).slice(0, 3);
        $.each(related, function (_, p) {
            $(buildProductCard(p, false)).appendTo("#related-grid").fadeIn(300);
        });
    }
});
