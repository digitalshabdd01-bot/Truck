export const jobs=[
  {slug:'truck-driver',title:'Truck Driver',department:'Transportation',location:'Delta, British Columbia',type:'Full-time',experience:'Experience details to be confirmed',summary:'Join the transportation team and help move customer freight safely and reliably.',responsibilities:['Operate assigned equipment responsibly','Complete required trip and delivery documentation','Communicate clearly with dispatch and customers'],qualifications:['Valid qualifications for the role','Commitment to safe operating practices','Reliable communication and attendance']},

  {slug:'dispatcher',title:'Dispatcher',department:'Operations',location:'Delta, British Columbia',type:'Full-time',experience:'Experience details to be confirmed',summary:'Help keep drivers, customers and freight moving with clear daily coordination.',responsibilities:['Coordinate driver and shipment activity','Monitor updates and escalate issues','Share accurate information with the operations team'],qualifications:['Calm, organized approach to problem solving','Clear written and verbal communication','Transportation experience is an asset']},

]

export const jobDepartments=[...new Set(jobs.map(job=>job.department))]
export const jobLocations=[...new Set(jobs.map(job=>job.location))]
