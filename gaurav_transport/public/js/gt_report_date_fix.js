frappe.after_ajax(function () {
    if (!frappe.query_report) return;

    const report_name = frappe.query_report.report_name;

    if (!["Trip Report", "Final Trip Report"].includes(report_name)) return;

    setTimeout(function () {
        const today = frappe.datetime.get_today();

        if (frappe.query_report.get_filter("to_date")) {
            frappe.query_report.set_filter_value("to_date", today);
        }

        if (frappe.query_report.get_filter("from_date")) {
            frappe.query_report.set_filter_value("from_date", today);
        }

        const from_filter = frappe.query_report.get_filter("from_date");
        const to_filter = frappe.query_report.get_filter("to_date");

        if (from_filter && to_filter) {
            from_filter.df.onchange = function () {
                const from_date = frappe.query_report.get_filter_value("from_date");
                const to_date = frappe.query_report.get_filter_value("to_date");

                if (from_date && to_date && to_date < from_date) {
                    frappe.query_report.set_filter_value("to_date", from_date);
                    frappe.msgprint("To Date cannot be before From Date");
                }
            };

            to_filter.df.onchange = function () {
                const from_date = frappe.query_report.get_filter_value("from_date");
                const to_date = frappe.query_report.get_filter_value("to_date");

                if (from_date && to_date && to_date < from_date) {
                    frappe.query_report.set_filter_value("to_date", from_date);
                    frappe.msgprint("To Date cannot be before From Date");
                }
            };
        }

        frappe.query_report.refresh();
    }, 800);
});
