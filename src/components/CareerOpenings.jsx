import { useMemo, useState } from 'react'
import JobCard from './JobCard.jsx'
import FilterSelect from './FilterSelect.jsx'
import { jobs, jobDepartments, jobLocations } from '../data/jobs.js'

export default function CareerOpenings({ onApply }) {
  const [query, setQuery] = useState('')
  const [department, setDepartment] = useState('')
  const [location, setLocation] = useState('')

  const results = useMemo(
    () =>
      jobs.filter(job => {
        const haystack =
          `${job.title} ${job.department} ${job.location} ${job.summary}`.toLowerCase()

        return (
          (!query || haystack.includes(query.toLowerCase())) &&
          (!department || job.department === department) &&
          (!location || job.location === location)
        )
      }),
    [query, department, location]
  )

  return (
    <section
      className="careerBoard careerOpenings"
      id="current-job-posts"
      aria-labelledby="current-job-posts-title"
    >
      <div className="careerSectionHeader">
        <div className="eyebrow">Careers / Current job openings</div>
        <h2 id="current-job-posts-title" tabIndex={-1}>
          Find your next opportunity.
        </h2>
        <p>
          Explore illustrative career opportunities across transportation,
          operations and commercial functions. These roles reflect potential
          areas of employment; confirmed vacancies will be published when
          available.
        </p>
      </div>

      <div className="jobFilters">
        <label>
          Search roles
          <input
            value={query}
            onChange={event => setQuery(event.target.value)}
            placeholder="Search by title or keyword"
          />
        </label>

        <FilterSelect
          label="Department"
          value={department}
          onChange={setDepartment}
          placeholder="All departments"
          options={['All departments', ...jobDepartments]}
        />

        <FilterSelect
          label="Location"
          value={location}
          onChange={setLocation}
          placeholder="All locations"
          options={['All locations', ...jobLocations]}
        />
      </div>

      <p className="notice">
        {results.length} sample position{results.length === 1 ? '' : 's'} shown.
      </p>

      <div className="jobResults">
        {results.length ? (
          results.map(job => (
            <JobCard job={job} key={job.slug} onApply={onApply} />
          ))
        ) : (
          <div className="emptyJobs">
            No positions match those filters. Try a different search.
          </div>
        )}
      </div>
    </section>
  )
}