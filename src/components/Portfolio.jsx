import { Component } from 'react';
import Toolbar from './Toolbar';
import ProjectList from './ProjectList';

class Portfolio extends Component {
  constructor(props) {
    super(props);
    this.state = {
      selected: 'All',
    };
  }

  onSelectFilter = (filter) => {
    this.setState({ selected: filter });
  };

  getFilteredProjects = () => {
    const { projects } = this.props;
    const { selected } = this.state;

    if (selected === 'All') {
      return projects;
    }

    return projects.filter((project) => project.category === selected);
  };

  getUniqueCategories = () => {
    const { projects } = this.props;
    const categories = ['All', ...new Set(projects.map((project) => project.category))];
    return categories;
  };

  render() {
    const { selected } = this.state;
    const filteredProjects = this.getFilteredProjects();
    const filters = this.getUniqueCategories();

    return (
      <div className="portfolio">
        <Toolbar
          filters={filters}
          selected={selected}
          onSelectFilter={this.onSelectFilter}
        />
        <ProjectList projects={filteredProjects} />
      </div>
    );
  }
}

export default Portfolio;

