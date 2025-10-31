import React from 'react'
import PageTitle from "@/components/ui/page-title"
import { Package } from 'lucide-react'
import PackageForm from '@/components/functional/package-form'

function AddPackage() {
    return (
        <div>
            <PageTitle title="Add Package" />
            <PackageForm
                formType='add'
            />
        </div>
    )
}

export default AddPackage
