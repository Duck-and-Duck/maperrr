// js/subscribe-ajax.js
jQuery(document).ready(function($) {
    $('#scf-subscribe-form').on('submit', function(e) {
        e.preventDefault();

        var $form = $(this),
            $msgBox = $('#scf-subscribe-message'),
            email = $form.find('input[name="sub_email"]').val(),
            nonce = $form.find('input[name="nonce"]').val();

        $msgBox.removeClass().text('Sending…');

        $.post(SCF_Subscribe.ajax_url, {
                action: 'scf_subscribe',
                sub_email: email,
                nonce: nonce
            })
            .done(function(response) {
                if (response.success) {
                    $msgBox
                        .removeClass()
                        .addClass('scf-success')
                        .css('color', '#28d4b4')
                        .text(response.data);
                    $form[0].reset();
                } else {
                    var msg = (response.data === 'You are already subscribed') ?
                        'You are already subscribed' :
                        'An error occurred. Please try again.';
                    $msgBox
                        .removeClass()
                        .addClass('scf-error')
                        .css('color', '#d4695b')
                        .text(msg);
                }
            })
            .fail(function() {
                $msgBox
                    .removeClass()
                    .addClass('scf-error')
                    .css('color', '#d4695b')
                    .text('An error occurred. Please try again.');
            });
    });
});