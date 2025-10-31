'use client'
import InfoMessage from '@/components/ui/info-message'
import PageTitle from '@/components/ui/page-title'
import Spinner from '@/components/ui/spinner'
import { IUser } from '@/interfaces'
import { getAllUsers, updateUserData } from '@/server-actions/users'
import React from 'react'
import toast from 'react-hot-toast'
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"
import { getDateTimeFormat } from '@/helpers/date-time-formats'

function AdminUsersPage() {
    const [users, setUsers] = React.useState<IUser[]>([])
    const [loading, setLoading] = React.useState(false)

    const fetchUsers = async () => {
        setLoading(true)
        const response = await getAllUsers()
        if (response.success) {
            setUsers(response.data)
        } else {
            setUsers([])
        }
        setLoading(false)
    };

    const handleRoleChange = async (userId: string, role: string) => {
        setLoading(true);
        const response = await updateUserData({ id: userId, role: role as "admin" | "user" });
        if (response.success) {
            const updatedUsers = users.map((user) =>
                user.id === userId ? { ...user, role: role as "admin" | "user" } : user
            );
            setUsers(updatedUsers);
            toast.success("User role updated successfully");
        } else {
            toast.error(response.message);
        }
        setLoading(false);
    }

    React.useEffect(() => {
        fetchUsers();
    }, []);

    const columns = ['ID', 'Name', 'Email', 'Role', 'Created At']
    return (
        <div className='flex flex-col gap-5'>
            <PageTitle title="All Users" />

            {loading && <Spinner />}

            {!loading && users.length === 0 && (
                <InfoMessage message="No members found in any bookings. " />
            )}

            {!loading && users.length > 0 && (
                <Table>
                    <TableHeader>
                        <TableRow className="bg-gray-100">
                            {columns.map((column) => (
                                <TableHead className="font-bold text-gray-800" key={column}>
                                    {column}
                                </TableHead>
                            ))}
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {users.map((user: IUser) => (
                            <TableRow key={user.id}>
                                <TableCell>{user.id}</TableCell>
                                <TableCell>{user.name}</TableCell>
                                <TableCell>{user.email}</TableCell>
                                <TableCell>
                                    <div className='p-2'>
                                        <select
                                            value={user.role || 'user'}
                                            name="role"
                                            className='border rounded p-2 text-sm border-gray-400'
                                            onChange={(e) => handleRoleChange(user.id, e.target.value)}>
                                            <option value="user" >User</option>
                                            <option value="admin">Admin</option>
                                        </select>
                                    </div>
                                </TableCell>
                                <TableCell>{getDateTimeFormat(user.created_at)}</TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            )}
        </div>
    )
}

export default AdminUsersPage
