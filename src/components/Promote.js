import { useState } from 'react';
function Promote() {
    let [employees, setEmployees] = useState([
        "Nirmitha",
        "Hemashree",
        "Chandana",
    ]);

    const [staff, setStaff] = useState(
        [
            {
                id: 1,
                name: 'Kiran',
                qual: 'Engineer',
                pic: 'https://render.fineartamerica.com/images/rendered/search/metal-print/7/10/break/images-medium-5/chris-farley-as-matt-foley-art.jpg',
                emp: '20 yrs emp in Java Developer',
            },
            {
                id: 2,
                name: 'Vamshi',
                qual: 'Accountant',
                pic: 'https://render.fineartamerica.com/images/rendered/search/print/8/8/break/images/artworkimages/medium/3/1-andy-warhol-mark-ashkenazi.jpg',
                emp: '10 yrs emp in SAP Accounting',
            },
            {
                id: 1,
                name: 'shoba',
                qual: 'HR',
                pic: 'https://render.fineartamerica.com/images/rendered/medium/acrylic-print/8/7.5/hangingwire/break/images/artworkimages/medium/2/marilyn-monroe-retro-paul-lovering.jpg',
                emp: '15 yrs emp in HR',
            }
        ]
    )
    const promoteEmp = (emp) => {
        employees = [emp, ...employees.filter((e) => e !== emp)];
        setEmployees(employees);
    }
    return (
        <>
            <h1 className='text-center'>Employee Promotion Module! </h1>
            <div className='container '>
                <table className=' table table-hover table table-striped w-75'>
                    <thead>
                        <tr className='table-danger'>
                            <th>Sl No.</th>
                            <th>Employee</th>
                            <th>Promote</th>
                        </tr>
                    </thead>
                    <tbody>
                        {
                            employees.map((emp, index) => (
                                <tr>
                                    <td>{index + 1}</td>
                                    <td>Mr/Mrs <strong>{emp}</strong></td>
                                    <td>
                                        <button onClick={() => promoteEmp(emp)} className='btn btn-success'>
                                            Promote
                                        </button>
                                    </td>
                                </tr>
                            ))
                        }
                    </tbody>
                </table>
            </div>
            <h3 className='text-center'>Staff Information</h3>
            <div className='container  justify-content-center'>
                {
                    staff.map((item) => (
                        <div className="card m-2" style={{ width: "18rem" }} key={item.id} >
                            <img src={item.pic} className="card-img-top" alt={item.name} />
                            <div className="card-body">
                                <h5 className="card-title">{item.name} </h5>
                                <p>{item.qual}</p>
                                <p className="card-text">{item.qual}- {item.emp}</p>
                                <a href="#" className="btn btn-primary">View</a>
                            </div>
                        </div>
                    ))
                }
            </div >

        </>
    );
};


export default Promote