import React, { Component } from 'react';
import List from './List';

class FilteredList extends Component {

    constructor(props) {
        super(props);
        this.state = {
            search: "",
            type: "All"
        };
    }

    onSearch = (value) => {
        this.setState({ search: value });
    }

    onFilter = (value) => {
        this.setState({ type: value });
    }

    matchesItem = (item) => {
        const nameMatch = item.name
            .toLowerCase()
            .search(this.state.search) !== -1;

        const typeMatch = this.state.type === "All"
            || item.type === this.state.type;

        return nameMatch && typeMatch;
    }

    render() {
        return (
            <div>
                <input
                    type="text"
                    placeholder="Search..."
                    onChange={e => this.onSearch(e.target.value)}
                />

                <select onChange={e => this.onFilter(e.target.value)}>
                    <option value="All">All</option>
                    <option value="Fruit">Fruit</option>
                    <option value="Vegetable">Vegetable</option>
                </select>

                <List items={this.props.items.filter(this.matchesItem)} />
            </div>
        );
    }
}

export default FilteredList;