$(document).ready(function(){
    $(".web_btn").click(function(){
        $(".project-popup").addClass("active");
    });
});

$(document).ready(function(){
    $(".project-popup__close").click(function(){
        $(".project-popup").removeClass("active");
    });

    $(".popup-img").click(function(){
    const number = 4;
    
    if (number % 2 === 0) {
            console.log('짝수');
       } else {
            console.log('홀수');
}
    });
});