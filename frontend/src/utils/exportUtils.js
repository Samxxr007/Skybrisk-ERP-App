export const downloadCSV = (data, filename) => {
    if (!data || !data.length) return;

    // Helper to flatten nested objects if needed, or just handle simple types
    const formatValue = (val) => {
        if (val === null || val === undefined) return '';
        if (typeof val === 'object') {
            // If it's a partner object or similar, use name or title
            return val.name || val.title || JSON.stringify(val);
        }
        return String(val);
    };

    const headers = Object.keys(data[0]).join(',');
    const rows = data.map(obj =>
        Object.values(obj)
            .map(val => `"${formatValue(val).replace(/"/g, '""')}"`)
            .join(',')
    );

    const csvContent = [headers, ...rows].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);

    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', `${filename}_${new Date().toISOString().slice(0, 10)}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
};
