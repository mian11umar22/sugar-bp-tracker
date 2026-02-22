import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';

export const generatePDF = (title, name, month, year, readings, type) => {
    const doc = jsPDF();
    const monthNames = [
        'January', 'February', 'March', 'April', 'May', 'June',
        'July', 'August', 'September', 'October', 'November', 'December'
    ];

    // Title
    doc.setFontSize(22);
    doc.setTextColor(94, 186, 36); // Umar's Green
    doc.text('UMARHEALTH', 14, 20);

    doc.setFontSize(16);
    doc.setTextColor(15, 23, 42); // Slate-900
    doc.text(`${title} - ${monthNames[month - 1]} ${year}`, 14, 32);

    // User Info
    doc.setFontSize(10);
    doc.setTextColor(100, 116, 139); // Slate-500
    doc.text(`Patient: ${name}`, 14, 40);
    doc.text(`Report Date: ${new Date().toLocaleDateString()}`, 14, 45);

    // Grouping Data
    const grouped = readings.reduce((acc, curr) => {
        const date = new Date(curr.date).toLocaleDateString();
        if (!acc[date]) acc[date] = { morning: '-', afternoon: '-', evening: '-', medicine: [], dateObj: curr.date };
        const val = type === 'sugar' ? `${curr.reading} mg/dL` : `${curr.systolic}/${curr.diastolic} mmHg`;
        acc[date][curr.timeSlot] = val;
        if (curr.medicine) acc[date].medicine.push(`${curr.timeSlot[0].toUpperCase()}: ${curr.medicine}`);
        return acc;
    }, {});

    const dates = Object.keys(grouped).sort((a, b) => new Date(grouped[a].dateObj) - new Date(grouped[b].dateObj));

    const tableRows = dates.map(date => [
        date,
        grouped[date].morning,
        grouped[date].afternoon,
        grouped[date].evening,
        grouped[date].medicine.join(', ') || '-'
    ]);

    autoTable(doc, {
        startY: 55,
        head: [['Date', 'Morning (Fasting)', 'Afternoon (Post-Meal)', 'Evening (Bedtime)', 'Medications']],
        body: tableRows,
        headStyles: { fillColor: [94, 186, 36], cellPadding: 5 },
        styles: { fontSize: 9, cellPadding: 4, font: 'helvetica' },
        alternateRowStyles: { fillColor: [248, 250, 252] },
    });

    doc.save(`${name.replace(/\s+/g, '_')}_${title.replace(/\s+/g, '_')}_${monthNames[month - 1]}.pdf`);
};
