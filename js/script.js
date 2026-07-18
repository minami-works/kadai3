$(function () {
  /*=================================================
  // 入力チェック（申し込みボタン押下時に実行）
  ===================================================*/
  $("#submit-button").on("click", function () {
    // エラーメッセージを表示するためのエリアを初期化
    $("#name-error").text("");
    $("#tel-error").text("");
    $("#reservation-error").text("");
    $("#lesson-error").text("");

    // 名前が未入力の場合
    if ($('input[name="your-name"]').val() == "") {
      // エラーメッセージをセット
      $("#name-error").text("名前は必須項目です。");
    }

    // 電話番号の入力欄に1つでも未入力がある場合
    if (
      $('input[name="your-tel1"]').val() == "" ||
      $('input[name="your-tel2"]').val() == "" ||
      $('input[name="your-tel3"]').val() == ""
    ) {
      // エラーメッセージをセット
      $("#tel-error").text("電話番号は必須項目です。");
    }

    // 予約日が未入力の場合
    if ($('input[name="your-reservation"]').val() == "") {
      // エラーメッセージをセット
      $("#reservation-error").text("予約日は必須項目です。");
    }
    if ($('input[name="course-type"]:checked').length === 0) {
      $("#course-type-error").text("受講形式は必須項目です。");
    }
  });

  $('input[name="course-type"]').on("change", function () {
    var selected = $(this).val();
    if (selected === "online") {
      $(".online-info").removeClass("is-hidden");
      $(".venue-info").addClass("is-hidden");
    } else {
      $(".venue-info").removeClass("is-hidden");
      $(".online-info").addClass("is-hidden");
    }
  });
});
