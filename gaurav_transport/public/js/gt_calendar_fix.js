frappe.ui.form.on('GT Trip Management', {
    refresh: function(frm) {
        setTimeout(function () {
            fix_calendar(frm);
        }, 500);
    }
});

function fix_calendar(frm) {
    ['trip_date', 'trip_start_date', 'trip_end_date'].forEach(function(fieldname) {

        let field = frm.fields_dict[fieldname];
        if (!field) return;

        let $wrapper = field.$wrapper;

        // Hide duplicate AD date display
        $wrapper.find('.nepali-date-display').hide();

        // Keep only one visible input
        let $inputs = $wrapper.find('input');

        if ($inputs.length > 1) {
            $inputs.each(function(index) {
                if (index < $inputs.length - 1) {
                    $(this).hide();
                } else {
                    $(this).show();
                }
            });
        }
    });
}
