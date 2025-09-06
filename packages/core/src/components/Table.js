"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Table = void 0;
const blessed_1 = __importDefault(require("blessed"));
const BaseComponent_1 = require("./BaseComponent");
class Table {
    constructor(props) {
        // Implement required methods by delegating to base component
        this.setVariant = (variant) => this.baseComponent.setVariant(variant);
        this.setSize = (size) => this.baseComponent.setSize(size);
        this.setState = (state) => this.baseComponent.setState(state);
        this.getConfig = () => this.baseComponent.getConfig();
        this.update = (props) => this.baseComponent.update(props);
        this.props = props;
        this.headers = props.headers;
        this.rows = props.rows;
        this.sortColumn = props.sortColumn ?? -1;
        this.sortDirection = props.sortDirection ?? 'asc';
        this.selectedRow = props.selectedRow ?? -1;
        const comp = (0, BaseComponent_1.createBoxBase)({
            ...props,
            borderStyle: props.borderStyle && props.borderStyle !== 'none' ? 'line' : undefined,
        }, 'table');
        // Create table element
        const el = blessed_1.default.table({
            parent: comp.el,
            data: this.getTableData(),
            keys: props.keys ?? true,
            mouse: props.mouse ?? true,
            style: {
                ...comp.theme,
                header: { fg: comp.theme.accent, bold: true },
                cell: { fg: comp.theme.foreground },
                selected: { bg: comp.theme.accent, fg: comp.theme.background },
            },
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            width: props.width,
            height: props.height,
            label: props.label,
            border: props.borderStyle && props.borderStyle !== 'none' ? 'line' : undefined,
        });
        this.el = el;
        this.theme = comp.theme;
        this.destroy = () => {
            el.destroy();
            comp.destroy();
        };
        this.baseComponent = comp;
        this.setupEventHandlers();
    }
    getTableData() {
        const data = [this.headers, ...this.rows.map(row => row.map(String))];
        // Apply sorting if specified
        if (this.sortColumn >= 0 && this.sortColumn < this.headers.length) {
            const sortedRows = [...this.rows].sort((a, b) => {
                const aVal = a[this.sortColumn];
                const bVal = b[this.sortColumn];
                if (typeof aVal === 'string' && typeof bVal === 'string') {
                    return this.sortDirection === 'asc' ?
                        aVal.localeCompare(bVal) : bVal.localeCompare(aVal);
                }
                else {
                    const aNum = Number(aVal);
                    const bNum = Number(bVal);
                    return this.sortDirection === 'asc' ? aNum - bNum : bNum - aNum;
                }
            });
            return [this.headers, ...sortedRows.map(row => row.map(String))];
        }
        return data;
    }
    setupEventHandlers() {
        const { onRowClick, onRowSelect, selectable } = this.props;
        // Handle row click
        if (onRowClick) {
            this.el.on('select', (_item, index) => {
                const rowIndex = index - 1; // Adjust for header
                if (rowIndex >= 0 && rowIndex < this.rows.length) {
                    onRowClick(rowIndex, this.rows[rowIndex]);
                }
            });
        }
        // Handle row selection
        if (selectable && onRowSelect) {
            this.el.on('select', (_item, index) => {
                const rowIndex = index - 1; // Adjust for header
                if (rowIndex >= 0 && rowIndex < this.rows.length) {
                    this.selectedRow = rowIndex;
                    onRowSelect(rowIndex, this.rows[rowIndex]);
                    this.updateTableDisplay();
                }
            });
        }
        // Handle sorting if enabled
        if (this.props.sortable) {
            this.el.key(['s'], () => {
                this.toggleSort();
            });
        }
    }
    updateTableDisplay() {
        this.el.setData(this.getTableData());
        // Note: Blessed TableElement doesn't support selection highlighting
        // Selection state is maintained internally for callback purposes
        this.el.screen.render();
    }
    toggleSort() {
        if (this.sortColumn === -1) {
            this.sortColumn = 0;
            this.sortDirection = 'asc';
        }
        else if (this.sortDirection === 'asc') {
            this.sortDirection = 'desc';
        }
        else {
            this.sortColumn = (this.sortColumn + 1) % this.headers.length;
            this.sortDirection = 'asc';
        }
        if (this.props.onSort) {
            this.props.onSort(this.sortColumn, this.sortDirection);
        }
        this.updateTableDisplay();
    }
    // Method to set table data
    setData(headers, rows) {
        this.headers = headers;
        this.rows = rows;
        this.updateTableDisplay();
    }
    // Method to set headers
    setHeaders(headers) {
        this.headers = headers;
        this.updateTableDisplay();
    }
    // Method to set rows
    setRows(rows) {
        this.rows = rows;
        this.updateTableDisplay();
    }
    // Method to add row
    addRow(row) {
        this.rows.push(row);
        this.updateTableDisplay();
    }
    // Method to remove row by index
    removeRow(index) {
        if (index >= 0 && index < this.rows.length) {
            this.rows.splice(index, 1);
            // Adjust selected row
            if (this.selectedRow === index) {
                this.selectedRow = -1;
            }
            else if (this.selectedRow > index) {
                this.selectedRow--;
            }
            this.updateTableDisplay();
        }
    }
    // Method to update row
    updateRow(index, row) {
        if (index >= 0 && index < this.rows.length) {
            this.rows[index] = row;
            this.updateTableDisplay();
        }
    }
    // Method to set cell value
    setCell(rowIndex, colIndex, value) {
        if (rowIndex >= 0 && rowIndex < this.rows.length &&
            colIndex >= 0 && colIndex < this.headers.length) {
            this.rows[rowIndex][colIndex] = value;
            this.updateTableDisplay();
        }
    }
    // Method to get cell value
    getCell(rowIndex, colIndex) {
        if (rowIndex >= 0 && rowIndex < this.rows.length &&
            colIndex >= 0 && colIndex < this.headers.length) {
            return this.rows[rowIndex][colIndex];
        }
        return undefined;
    }
    // Method to set sort column
    setSortColumn(column) {
        if (column >= -1 && column < this.headers.length) {
            this.sortColumn = column;
            this.updateTableDisplay();
        }
    }
    // Method to set sort direction
    setSortDirection(direction) {
        this.sortDirection = direction;
        this.updateTableDisplay();
    }
    // Method to sort by column
    sortByColumn(column, direction) {
        if (column >= 0 && column < this.headers.length) {
            this.sortColumn = column;
            this.sortDirection = direction;
            this.updateTableDisplay();
        }
    }
    // Method to clear sorting
    clearSort() {
        this.sortColumn = -1;
        this.sortDirection = 'asc';
        this.updateTableDisplay();
    }
    // Method to set selected row
    setSelectedRow(rowIndex) {
        if (rowIndex >= -1 && rowIndex < this.rows.length) {
            this.selectedRow = rowIndex;
            this.updateTableDisplay();
        }
    }
    // Method to get selected row
    getSelectedRow() {
        return this.selectedRow;
    }
    // Method to get selected row data
    getSelectedRowData() {
        if (this.selectedRow >= 0 && this.selectedRow < this.rows.length) {
            return this.rows[this.selectedRow];
        }
        return undefined;
    }
    // Method to set sortable
    setSortable(sortable) {
        this.props.sortable = sortable;
    }
    // Method to set selectable
    setSelectable(selectable) {
        this.props.selectable = selectable;
        if (!selectable) {
            this.selectedRow = -1;
        }
    }
    // Method to get row count
    getRowCount() {
        return this.rows.length;
    }
    // Method to get column count
    getColumnCount() {
        return this.headers.length;
    }
    // Method to get table dimensions
    getTableDimensions() {
        return {
            rows: this.rows.length,
            columns: this.headers.length,
        };
    }
    // Method to check if table is empty
    isEmpty() {
        return this.rows.length === 0;
    }
    // Method to check if column is sorted
    isColumnSorted(column) {
        return this.sortColumn === column;
    }
    // Method to get sort info
    getSortInfo() {
        return {
            column: this.sortColumn,
            direction: this.sortDirection,
        };
    }
    // Static method to create table with specific configuration
    static create(props) {
        return new Table(props);
    }
    // Static method to create simple table
    static simple(headers, rows) {
        return new Table({ headers, rows });
    }
    // Static method to create sortable table
    static sortable(headers, rows, onSort) {
        return new Table({ headers, rows, sortable: true, onSort });
    }
}
exports.Table = Table;
//# sourceMappingURL=Table.js.map