export default function Link({to,children,className}){return <a className={className} href={'#'+to}>{children}</a>}
