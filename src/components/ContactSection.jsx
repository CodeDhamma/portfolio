import { MailIcon, Mail, Linkedin, Send, PhoneIcon, Twitter, Instagram, Twitch,  Youtube, Facebook, MapPin, } from 'lucide-react'
import {cn} from '@/lib/utils'
import { useFormik } from 'formik'
import { contactSchema } from '../schemas';
import { toast } from 'react-toastify';


const initialValues = {
    name: "",
    email: "",
    message:""
};

export const ContactSection = () => {

   
    
    const { values, errors, touched, handleBlur, handleChange, handleSubmit } = useFormik({
    initialValues: initialValues,
    validationSchema: contactSchema,
    
    onSubmit: (values, action) => {
       
        console.log(values);
        action.resetForm();
    }
   })


console.log(errors);






    return (
        <section id='contact' className='py-24 px-4 relative bg-secondary/30'>
            <div className='container mx-auto max-w-5xl '>
                <h2 className='text-3xl md:text-4xl font-bold mb-4 text-center'>
                    Get In <span className='text-primary'>Touch</span>
                </h2>
                <p className=" text-muted-foreground text-center mb-12 max-w-2xl mx-auto">
                    Have a project in mind or want to collaborate? Fell free to reach out.
                    I'm always open to discussing new oppurtunities.
                </p>
                <div className='grid grid-cols-1 md:grid-cols-2 gap-12 '>
                    <div className='space-y-8'>
                        <h3 className='text-2xl font-semibold mb-6'>Contact Information</h3>
                        <div className='space-y-6 justify-center '>
                            <div className='flex place-items-start space-x-4'>
                                <div className='p-3 rounded-full bg-primary/10 '>
                                    <MailIcon className='h-6 w-6 text-primary' />
                                </div>
                                <div>
                                    <h4 className='font-medium'>Email</h4>
                                    <a
                                        href="mailto:codedhamma@gmail.com"
                                        className='text-muted-foreground hover:text-primary transition-colors duration-300'
                                    >
                                        codedhamma@gmail.com
                                    </a>
                                </div>
                            </div>
                            {/* <div className='flex place-items-start space-x-4'>
                                <div className='p-3 rounded-full bg-primary/10 '>
                                    <PhoneIcon className='h-6 w-6 text-primary' />
                                </div>
                                <div>
                                    <h4 className='font-medium'>Phone</h4>
                                    <a
                                        href="tel:+919501110977"
                                        className='text-muted-foreground hover:text-primary transition-colors duration-300'
                                    >
                                        +91 950 1110 977
                                    </a>
                                </div>

                            </div> */}
                            <div className='flex items-start space-x-4'>
                                <div className='p-3 rounded-full bg-primary/10 '>
                                    <MapPin className='h-6 w-6 text-primary' />
                                </div>
                                <div>
                                    <h4 className='font-medium'>Location</h4>
                                    <a
                                        className='text-muted-foreground hover:text-primary transition-colors duration-300'
                                    >
                                        Chandigarh - UT, India
                                    </a>
                                </div>
                            </div>
                        </div>
                        <div className='pt-8'>
                            <h4 className='font-medium mb-4'>Get Social :</h4>
                            <div className='flex space-x-4 justify-center'>
                                <a href="https://linkedin.com/#" target='_blank'>
                                    <Linkedin/>
                                </a>
                                <a href="https://x.com/#" target='_blank'>
                                    <Twitter />
                                </a>
                                <a href="https://facebook.com/#" target='_blank'>
                                    <Facebook />
                                </a>
                                <a href="#" target='_blank'>
                                    <Twitch />
                                </a>
                                <a href="https://youtube.com/#" target='_blank'>
                                    <Youtube />
                                </a>

                            </div>
                        </div>
                    </div>
                    <div className='bg-card p-8 rounded-lg shadow-xs'>
                        <h3 className='text-2xl md:text-3xl font-semibold mb-6'>Send a Message</h3>
                        <form onSubmit={handleSubmit} className='space-y-6 '>

                            <div>
                                <label
                                    htmlFor="name"
                                    className='block text-sm font-medium mb-2'
                                >
                                    {" "}
                                    Your Name
                                </label>
                                <input
                                    type="text"
                                    id='name'
                                    name='name'
                                    autoComplete='off'
                                    required
                                    className='w-full px-4 py-3 rounded-md border border-input bg-background focus:outline-hidden focus:ring-2 focus:ring-primary cursor-pointer '
                                    placeholder='Enter Your Name'
                                    value={values.name}
                                    onChange={handleChange}
                                    onBlur={handleBlur}
                                />
                                { 
                                    errors.name && touched.name ? 
                                    ( <p className='text-sm text-red-600'>{errors.name}</p>
                                    ) : null
                                }
                            </div>

                            <div>
                                <label
                                    htmlFor="email"
                                    className='block text-sm font-medium mb-2'
                                >
                                    {" "}
                                    Your Email
                                </label>
                                <input
                                    type="email"
                                    id='email'
                                    name='email'
                                    autoComplete='off'
                                    required
                                    className='w-full px-4 py-3 rounded-md border border-input bg-background focus:outline-hidden focus:ring-2 focus:ring-primary cursor-pointer '
                                    placeholder='youremail@email.com'
                                    value={values.email}
                                    onChange={handleChange}
                                    onBlur={handleBlur}
                                />
                               
                                { 
                                    errors.email && touched.email ? 
                                    ( <p className='text-sm text-red-600'>{errors.email}</p>
                                    ) : null
                                }
                            </div>
                            <div>
                                <label 
                                    htmlFor="message"
                                    className='block text-sm font-medium !mb-2'                                
                                > 
                                    {" "}
                                    Your Message 
                                </label>

                                <textarea
                                    id='message'
                                    name='message'
                                    autoComplete='off'
                                    required
                                    className='w-full h-25 px-4 py-3 rounded-md border border-input bg-background focus:outline-hidden focus:ring-2 focus:ring-primary resize-none cursor-pointer '
                                    placeholder='Write Your message'
                                    value={values.message}
                                    onChange={handleChange}
                                    onBlur={handleBlur}

                                />
                                
                                { 
                                    errors.message && touched.message ? 
                                    ( <p className='text-sm text-red-600'>{errors.message}</p>
                                    ) : null
                                }
                              
                            </div>
                            
                            <button 
                                type='submit' 
                                className={cn(
                                    "cosmic-button w-full flex items-center justify-center gap-2 cursor-pointer"
                                )}
                            >
                                Send Message <Send size={16} />
                            </button>

                        </form>
                    </div>
                </div>
            </div>
        </section>
    )
}

