// ========= ID ========= //
// Locket: Gold + Filter Pack
// @natt1502 (Cao Phúc)
(function () {
    var ua = $request.headers["User-Agent"] || $request.headers["user-agent"] || "";

    // Chỉ can thiệp app Locket, tránh ảnh hưởng app khác
    if (!ua.includes("Locket")) {
        $done({ body: $response.body });
        return;
    }

    var obj;
    try {
        obj = JSON.parse($response.body);
    } catch (e) {
        $done({ body: $response.body });
        return;
    }

    obj.Attention = "Chào mừng bạn đã đến Locket Gold của Cao Phúc!";

    var FAR_FUTURE = "9999-01-09T10:10:14Z";
    // Tự động lấy ngày hiện tại (thay cho 2005-01-09)
    var PAST = new Date().toISOString().split(".")[0] + "Z";

    function makeSub(productId, priceAmount, priceCurrency) {
        return {
            auto_resume_date: null,
            display_name: productId,
            is_sandbox: true,
            ownership_type: "PURCHASED",
            billing_issues_detected_at: null,
            management_url: "https://apps.apple.com/account/subscriptions",
            period_type: "normal",
            price: {
                amount: priceAmount,
                currency: priceCurrency
            },
            expires_date: FAR_FUTURE,
            grace_period_expires_date: null,
            refunded_at: null,
            unsubscribe_detected_at: null,
            original_purchase_date: PAST,
            purchase_date: PAST,
            store: "app_store",
            store_transaction_id: "2000001108724193"
        };
    }

    function makeEnt(productId) {
        return {
            grace_period_expires_date: null,
            purchase_date: PAST,
            product_identifier: productId,
            expires_date: FAR_FUTURE
        };
    }

    obj.subscriber = obj.subscriber || {};
    obj.subscriber.subscriptions = obj.subscriber.subscriptions || {};
    obj.subscriber.entitlements = obj.subscriber.entitlements || {};

    // ========== 1. UNLOCK GOLD ==========
    var goldProduct = "locket_1600_1y";
    obj.subscriber.subscriptions[goldProduct] = makeSub(goldProduct, 399000.0, "VND");
    obj.subscriber.entitlements["Gold"] = makeEnt(goldProduct);

    // ========== 2. UNLOCK FILTER PACK (đã bật) ==========
    var pack10Product = "com.locket.Locket.FilterPack_10Photos_400";
    obj.subscriber.subscriptions[pack10Product] = makeSub(pack10Product, 0.0, "USD");
    obj.subscriber.entitlements["effect_pack_10"] = makeEnt(pack10Product);

    var pack20Product = "com.locket.Locket.FilterPack_20Photos_500";
    obj.subscriber.subscriptions[pack20Product] = makeSub(pack20Product, 0.0, "USD");
    obj.subscriber.entitlements["effect_pack_20"] = makeEnt(pack20Product);

    $done({
        body: JSON.stringify(obj)
    });
})();
