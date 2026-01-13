export default function ProjectCard({ project }) {
  return (
    <div className="bg-white rounded-xl shadow p-6 hover:shadow-lg transition">
      <h3 className="text-xl font-semibold mb-2">
        {project.title}
      </h3>

      <p className="text-gray-600 mb-4">
        {project.description}
      </p>

      <div className="flex flex-wrap gap-2 mb-4">
        {project.tech.map((tech, index) => (
          <span
            key={index}
            className="text-sm bg-gray-100 px-3 py-1 rounded-full"
          >
            {tech}
          </span>
        ))}
      </div>

      <div className="flex gap-4">
        {project.live && (
          <a
            href={project.live}
            target="_blank"
            className="text-blue-600 hover:underline"
          >
            Live
          </a>
        )}
        {project.github && (
          <a
            href={project.github}
            target="_blank"
            className="text-gray-800 hover:underline"
          >
            GitHub
          </a>
        )}
      </div>
    </div>
  )
}
