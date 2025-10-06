import React, { useState, useEffect } from 'react';
import { Segmented, Badge, Skeleton } from 'antd';
import agent from "../../../../app/agent";
import { toast } from 'react-toastify';
import { useParams } from 'react-router-dom';
import CustomTable from "../../../../components/common/table/CustomTable";
import Tr from "../../../../components/common/table/Tr";
import Th from "../../../../components/common/table/Th";
import Td from "../../../../components/common/table/Td";

// Helper function to calculate relative time
const getRelativeTime = (date) => {
    const now = new Date();
    const diffInMs = now - date;
    const diffInSeconds = Math.floor(diffInMs / 1000);
    const diffInMinutes = Math.floor(diffInSeconds / 60);
    const diffInHours = Math.floor(diffInMinutes / 60);
    const diffInDays = Math.floor(diffInHours / 24);

    if (diffInDays > 0) {
        return `about ${diffInDays} day${diffInDays > 1 ? 's' : ''} ago`;
    } else if (diffInHours > 0) {
        return `about ${diffInHours} hour${diffInHours > 1 ? 's' : ''} ago`;
    } else if (diffInMinutes > 0) {
        return `about ${diffInMinutes} minute${diffInMinutes > 1 ? 's' : ''} ago`;
    } else {
        return `just now`;
    }
};

const SiteDetailsReportTables = () => {
    const { id } = useParams();
    const siteId = parseInt(id, 10);
    const [timePeriod, setTimePeriod] = useState('hourly');
    const [tablesData, setTablesData] = useState({
        cameraStatus: [],
        powerSupplyStatus: [],
        activityStatus: [],
        chargerFailoverStatus: [],
    });
    const [isLoading, setIsLoading] = useState(false);
    const [sortBy, setSortBy] = useState({ property: 'period', order: 'asc' });

    useEffect(() => {
        if (!siteId) {
            toast.warn('Invalid site ID. Please check the URL.');
            return;
        }

        const fetchData = async () => {
            setIsLoading(true);
            try {
                const tableNames = [
                    'cameraStatus',
                    'powerSupplyStatus',
                    'activityStatus',
                    'chargerFailoverStatus',
                ];

                const statusMaps = {
                    cameraStatus: {
                        0: 'Disconnected',
                        1: 'Connected',
                        2: 'Pending',
                        3: 'Failed',
                    },
                    powerSupplyStatus: {
                        0: 'DC plugin',
                        1: 'Internal Battery',
                    },
                    activityStatus: {
                        0: 'Power OFF',
                        1: 'Power ON',
                        2: 'Pending',
                        3: 'Failed',
                    },
                    chargerFailoverStatus: {
                        0: 'Available',
                        1: 'Not Available',
                        2: 'Pending',
                        3: 'Failed',
                    },
                };

                const newTablesData = {};

                for (const name of tableNames) {
                    const model = {
                        name: name,
                        period: timePeriod,
                    };
                    const response = await agent.isite.deviceReport(siteId, model);
                    const result = response.body.result || [];

                    const tableData = result.map((item, index) => ({
                        row: (index + 1).toString(),
                        status: statusMaps[name][item.value] || 'Unknown',
                        period: item.time,
                    }));

                    newTablesData[name] = tableData;
                }

                setTablesData(newTablesData);
            } catch (error) {
                console.error('Failed to fetch table data:', error);
                toast.error('Failed to load table data. Please try again.');
            } finally {
                setIsLoading(false);
            }
        };

        fetchData();
    }, [siteId, timePeriod]);

    const sortData = (data) => {
        return [...data].sort((a, b) => {
            const { property, order } = sortBy;
            let comparison = 0;

            if (property === 'row') {
                comparison = parseInt(a.row) - parseInt(b.row);
            } else if (property === 'status') {
                comparison = a.status.localeCompare(b.status);
            } else if (property === 'period') {
                comparison = new Date(a.period) - new Date(b.period);
            }

            return order === 'asc' ? comparison : -comparison;
        });
    };

    const tables = [
        { name: 'Camera Status', data: sortData(tablesData.cameraStatus), key: 'cameraStatus' },
        { name: 'Power Supply', data: sortData(tablesData.powerSupplyStatus), key: 'powerSupplyStatus' },
        { name: 'Device Power ON/OFF', data: sortData(tablesData.activityStatus), key: 'activityStatus' },
        { name: 'Charger Status', data: sortData(tablesData.chargerFailoverStatus), key: 'chargerFailoverStatus' },
    ];

    const handleSort = (property) => {
        setSortBy((prev) => ({
            property,
            order: prev.property === property && prev.order === 'asc' ? 'desc' : 'asc',
        }));
    };

    const periodOptions = [
        { label: 'Hourly', value: 'hourly' },
        { label: 'Daily', value: 'daily' },
        { label: 'Weekly', value: 'weekly' },
        { label: 'Monthly', value: 'monthly' },
        { label: 'Yearly', value: 'yearly' },
    ];

    return (
        <div className="p-2">
            <style>
                {`
                    .custom-table-container {
                        margin-bottom: 20px;
                        padding: 10px;
                        border-radius: 8px;
                        border: 1px solid #D7D9DB;
                        box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
                    }
                    .table-wrapper {
                        max-height: 240px;
                        overflow-y: auto;
                        position: relative;
                    }
                    .custom-table {
                        width: 100%;
                    }
                    .custom-table thead th {
                        position: sticky;
                        top: 0;
                        background-color: #f9fafb;
                        z-index: 1;
                    }
                    .custom-table tbody tr {
                        background-color: #ffffff;
                    }
                    .custom-table th, .custom-table td {
                        text-align: left;
                    }
                    .custom-table .pointer {
                        cursor: pointer;
                    }
                    .custom-table .sorting {
                        background-color: #d1d5db;
                    }
                    .table-wrapper::-webkit-scrollbar {
                        width: 8px;
                    }
                    .table-wrapper::-webkit-scrollbar-thumb {
                        background-color: #d1d5db;
                        border-radius: 4px;
                    }
                    .table-wrapper::-webkit-scrollbar-track {
                        background-color: #f1f1f1;
                    }
                `}
            </style>
            {isLoading ? (
                <div className="p-4">
                    <Skeleton active paragraph={{ rows: 4 }} />
                </div>
            ) : siteId ? (
                <>
                    <div className="mb-4 flex justify-center">
                        <Segmented
                            options={periodOptions}
                            value={timePeriod}
                            onChange={(value) => setTimePeriod(value)}
                            style={{
                                backgroundColor: '#fff',
                                borderRadius: '20px',
                                padding: '2px',
                            }}
                            className="custom-segmented"
                        />
                    </div>
                    <div className="flex flex-col gap-2">
                        {tables.map((table) => (
                            <div key={table.key} className="custom-table-container">
                                <h3 className="mb-1 text-sm font-semibold text-center">{table.name}</h3>
                                <div className="table-wrapper">
                                    <CustomTable
                                        isLoading={isLoading}
                                        minWidth="max(300px, 100%)"
                                        className="custom-table"
                                    >
                                        <thead style={{position:'sticky', top:0}}>
                                        <Tr isHeader={true}>
                                            <Th className={sortBy.property === 'row' ? 'sorting' : ''} width="20%">
                                                <div className="flex items-center gap-3">
                                                    <span className="font-medium">Row</span>
                                                    <svg
                                                        width="16"
                                                        height="16"
                                                        className="pointer"
                                                        onClick={() => handleSort('row')}
                                                    >
                                                        <use href="#icon-arrow-down-2"></use>
                                                    </svg>
                                                </div>
                                            </Th>
                                            <Th className={sortBy.property === 'status' ? 'sorting' : ''} width="30%">
                                                <div className="flex items-center gap-3">
                                                    <span className="font-medium">Status</span>
                                                    <svg
                                                        width="16"
                                                        height="16"
                                                        className="pointer"
                                                        onClick={() => handleSort('status')}
                                                    >
                                                        <use href="#icon-arrow-down-2"></use>
                                                    </svg>
                                                </div>
                                            </Th>
                                            <Th className={sortBy.property === 'period' ? 'sorting' : ''} width="50%">
                                                <div className="flex items-center gap-3">
                                                    <span className="font-medium">Time</span>
                                                    <svg
                                                        width="16"
                                                        height="16"
                                                        className="pointer"
                                                        onClick={() => handleSort('period')}
                                                    >
                                                        <use href="#icon-arrow-down-2"></use>
                                                    </svg>
                                                </div>
                                            </Th>
                                        </Tr>
                                        </thead>
                                        <tbody>
                                        {!isLoading &&
                                            table.data.map((item, index) => {
                                                const date = new Date(item.period);
                                                const relativeTime = getRelativeTime(date);
                                                const time24 = date.toLocaleTimeString('en-US', {
                                                    hour: '2-digit',
                                                    minute: '2-digit',
                                                    second: '2-digit',
                                                    hour12: false,
                                                });
                                                const dateStr = date.toLocaleDateString('en-US', {
                                                    year: 'numeric',
                                                    month: '2-digit',
                                                    day: '2-digit',
                                                }).replace(/\//g, '-');

                                                return (
                                                    <Tr key={index}>
                                                        <Td>
                                                            {item.row}
                                                        </Td>
                                                        <Td>
                                                            <span className="flex items-center">
                                                                {item.status === 'Connected' || item.status === 'Power ON' || item.status === 'Available' || item.status === 'DC plugin' ? (
                                                                    <Badge
                                                                        status="success"
                                                                        dot={true}
                                                                        className="mr-2"
                                                                    />
                                                                ) : item.status === 'Disconnected' || item.status === 'Power OFF' || item.status === 'Not Available' || item.status === 'Internal Battery' ? (
                                                                    <Badge
                                                                        status="error"
                                                                        dot={true}
                                                                        className="mr-2"
                                                                    />
                                                                ) : (
                                                                    <span
                                                                        className={`inline-block w-2 h-2 rounded-full mr-2 ${
                                                                            item.status === 'Pending' ? 'bg-yellow-500' :
                                                                                item.status === 'Failed' ? 'bg-red-500' :
                                                                                    'bg-gray-300'
                                                                        }`}
                                                                    ></span>
                                                                )}
                                                                {item.status}
                                                            </span>
                                                        </Td>
                                                        <Td>
                                                            <div className="flex flex-col">
                                                                <span>{relativeTime}</span>
                                                                <span className="text-xs text-gray-500">
                                                                    {`${dateStr} • ${time24}`}
                                                                </span>
                                                            </div>
                                                        </Td>
                                                    </Tr>
                                                );
                                            })}
                                        </tbody>
                                    </CustomTable>
                                </div>
                            </div>
                        ))}
                    </div>
                </>
            ) : (
                <div className="text-center py-4">Invalid site ID. Please check the URL.</div>
            )}
        </div>
    );
};

export default SiteDetailsReportTables;