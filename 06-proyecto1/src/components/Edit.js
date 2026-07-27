import React from 'react'

export const Edit = () => {
    const componentTitle = "Edit Movie";
  return (
    <div className='edit_form'>
        <h3 className='title'>{componentTitle}</h3>
        <form>
            <input 
                type='text'
                name='title'
                className='editTitle'
                defaultValue="Original Value" />
            <textarea
                name="description"
                defaultValue="Original Description"
                className='editDescription' />

            <input type='submit' className='edit' value="Update" />
        </form>
    </div>
  )
}
