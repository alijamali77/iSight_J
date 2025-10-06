import React, { useState, useEffect } from 'react';
import { toast } from 'react-toastify';
import agent from '../../../../app/agent';
import { useParams } from 'react-router-dom';
import { Progress, Spin } from 'antd';
import { SlRefresh } from 'react-icons/sl';

const StorageUsage = () => {
    const { id } = useParams();
    const siteId = parseInt(id, 10);
    const [storageData, setStorageData] = useState({
        usedStorage: 0,
        usagePercentage: 0,
        totalStorage: 0,
    });
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const fetchStorageData = async () => {
        try {
            setLoading(true);
            const response = await agent.isite.getSiteDeviceSpace(siteId);
            setStorageData({
                usedStorage: response.body.usedStorage,
                usagePercentage: response.body.usagePercentage,
                totalStorage: response.body.totalStorage,
            });
        } catch (err) {
            setError('Failed to fetch storage data');
            toast.error('Failed to fetch storage data');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (siteId) {
            fetchStorageData();
        } else {
            setError('No site ID provided');
            setLoading(false);
        }
    }, [siteId]);

    if (loading) {
        return (
            <div style={{ textAlign: 'center', padding: '20px' }}>
                <Spin tip="Loading storage data..." />
            </div>
        );
    }

    if (error) {
        return (
            <div style={{ textAlign: 'center', padding: '20px', color: 'red' }}>
                {error}
            </div>
        );
    }

    return (
        <div className="p-5">
            <div className="flex flex-row justify-between">
                <div className="font-bold text-[18px]">
                    Device Storage Usage
                </div>
                <div
                    className="pointer rounded-full border border-gray-100"
                    onClick={fetchStorageData}
                >
                    <SlRefresh className="text-[22px] text-gray-500 m-2" />
                </div>
            </div>
            <div className="flex flex-col lg:flex-row justify-between lg:items-center gap-4 mt-2">
                <div className="text-lg text-gray-700">
                    <span className="font-semibold">Used Storage: </span>
                    {storageData.usedStorage} GB
                </div>
                <div className="text-lg text-gray-700">
                    <span className="font-semibold">Total Storage: </span>
                    {storageData.totalStorage} GB
                </div>
                <div className="flex flex-row items-center gap-2 text-lg text-gray-700">
                    <span className="font-semibold">Usage Percentage: </span>
                    <Progress
                        percent={storageData.usagePercentage}
                        status="active"
                        strokeColor={{ '0%': '#FFCB05', '100%': '#ff0707' }}
                        style={{ width: '200px' }}
                    />
                </div>
            </div>
        </div>
    );
};

export default StorageUsage;