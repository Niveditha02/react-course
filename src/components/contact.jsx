const Contact = () => {
    return(
        <div>
            <h1 className="font-bold text-3cl p-4 m-4">Contact Us</h1>
            <form>
                <input type="text" className="border border-black p-2 m-2" placeholder="name"/>
                <input type="text" className="border border-gray p-2 m-2" placeholder="phone number"/>
                <button className=" border border-black bg-amber-400">Submit</button>
            </form>
            <p>If you have any questions or concerns, please feel free to reach out to us. You can contact us via email at contact@fooddeliveryapp.com.</p>
        </div>
    )
}

export default Contact;