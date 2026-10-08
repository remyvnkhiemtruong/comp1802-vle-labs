/* jQuery interactions for Personal Website */
$(function () {
    // Smooth fade-in animation for main content
    $("main").hide().fadeIn(350);

    // Subtle row highlight on table hover
    $("table tr").hover(
        function () {
            $(this).css("background-color", "#e0f2fe");
        },
        function () {
            $(this).css("background-color", "");
        }
    );

    // Handle contact form submission with jQuery
    $("#contactForm").on("submit", function (e) {
        e.preventDefault();
        var fullName = $.trim($("#fullName").val());
        var email = $.trim($("#email").val());
        var message = $.trim($("#message").val());

        if (!fullName || !email || !message) {
            $("#contactStatus")
                .stop(true, true)
                .css({ color: "#b91c1c", background: "#fee2e2", borderColor: "#fca5a5" })
                .text("Please fill in your Full Name, Email, and Message.")
                .slideDown(200);
            return;
        }

        $("#contactStatus")
            .stop(true, true)
            .css({ color: "#166534", background: "#dcfce7", borderColor: "#86efac" })
            .html("Thank you, <strong>" + $("<div>").text(fullName).html() + "</strong>! Your message has been received.")
            .slideDown(250);
        this.reset();
    });

    $("#contactForm").on("reset", function () {
        $("#contactStatus").slideUp(200);
    });
});
