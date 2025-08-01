import React from 'react'

function Projects() {
    const projects = [
  {
    id: 1,
    title: "A Buisiness page for Resin Art ",
    description: "A Buisinesss page is devoloped for a brand called heartificially Resin for automate their buisiness",
    technologies: ["Html", "Bootstrap", "CSS"],
    link: "https://resinbuisiness.netlify.app/",
    github: "https://github.com/ASWANA123-as/ResinBuisinessPage"
  },
  {
    id: 2,
    title: "To-Do List",
    description: "A minimalistic to-do list with local storage support and filter functionality for tasks (all/active/completed).",
    technologies: ["JavaScript", "HTML", "CSS"],
    link: "https://yourtodolist.example.com",
    github: "https://github.com/ASWANA123-as/Assignment8-Todolist"
  },
  {
    id: 3,
    title: "Movie Search App",
    description: "A movie browser app that fetches data from the OMDB API, allowing users to search movies by title and view basic details.",
    technologies: ["JavaScript", "Bootstrap", "API"],
    link: "https://yourmoviesearch.example.com",
    github: "https://github.com/ASWANA123-as/Assignment9-movie"
  },
  {
    id: 4,
    title: "Portofolio",
    description: "A clean and responsive portfolio website to showcase my projects and skills ",
    technologies: ["HTML", "CSS","Bootstrap"],
    link: "https://yourportfolio.example.com",
    github: "https://github.com/ASWANA123-as/portfolio-website"
  }
];

  return (
    <div className="mx-auto max-w-4xl px-4 py-12">
  <h2 className="text-3xl font-bold text-red-500 mb-8 border-b pb-2 border-red-200">
   Projects
  </h2>

  <div className="space-y-8">
    {projects.map((project) => (
      <div
        key={project.id}
        className="bg-white border border-gray-200 rounded-xl shadow-md p-6 transition hover:shadow-xl hover:bg-pink-100"
      >
        <h3 className="text-2xl font-semibold text-gray-800 mb-2">
          {project.title}
        </h3>
        <p className="text-gray-600 text-base mb-4">
          {project.description}
        </p>
        <div className="flex flex-wrap gap-2 mb-4">
          {project.technologies?.map((tech, index) => (
            <span
              key={index}
              className="bg-blue-100 text-blue-700 text-sm px-3 py-1 rounded-full"
            >
              {tech}
            </span>
          ))}
        </div>
        <div className="flex gap-4">
          <a
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            className="text-indigo-600 hover:underline text-sm font-medium"
          >
            Live Demo
          </a>
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-600 hover:underline text-sm font-medium"
          >
            GitHub
          </a>
        </div>
      </div>
    ))}
  </div>
</div>

  )
}

export default Projects