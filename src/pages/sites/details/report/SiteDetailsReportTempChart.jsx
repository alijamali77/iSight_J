import React, {useState, useEffect} from 'react';
import {LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer} from 'recharts';
import agent from "../../../../app/agent";
import {toast} from 'react-toastify';
import {useStore} from '../../../../app/stores/store';
import {useParams} from 'react-router-dom';
import {Segmented, Skeleton} from 'antd';

Date.prototype.getWeek = function () {
    const onejan = new Date(this.getFullYear(), 0, 1);
    return Math.ceil((((this - onejan) / 86400000) + onejan.getDay() + 1) / 7);
};

const SiteDetailsReportTempChart = () => {
    const {siteStore} = useStore();
    const {id} = useParams();
    const siteId = parseInt(id, 10);
    const [timePeriod, setTimePeriod] = useState('hourly');
    const [chartData, setChartData] = useState([]);
    const [isLoading, setIsLoading] = useState(false);

    useEffect(() => {
        if (siteId && !siteStore.selectedSite) {
            siteStore.setSelectedSite({id: siteId});
            localStorage.setItem('selectedSite', JSON.stringify({id: siteId}));
        }
    }, [siteId, siteStore]);

    useEffect(() => {
        if (!siteId) {
            setChartData([]);
            setIsLoading(false);
            toast.warn('Invalid site ID. Please check the URL.');
            return;
        }

        const fetchData = async () => {
            setIsLoading(true);
            try {
                const model = {
                    name: 'deviceTemp',
                    period: timePeriod,
                };
                const response = await agent.isite.deviceReport(siteId, model);
                const result = response.body.result;

                const transformedData = result.map(item => {
                    let name;
                    switch (timePeriod) {
                        case 'hourly':
                            const dateTimeHourly = item.time.split(' ');
                            name = `${dateTimeHourly[0]}${"\u00A0".repeat(5)}${dateTimeHourly[1]}`; // e.g., "2023-10-01     14:00:00"
                            break;
                        case 'daily':
                        case 'weekly':
                        case 'monthly':
                        case 'yearly':
                            const dateTime = item.time.split(' ');
                            name = `${dateTime[0]}${"\u00A0".repeat(5)}${dateTime[1]}`; // e.g., "2023-10-01     14:00:00"
                            break;
                        default:
                            name = item.time;
                    }
                    return {
                        name,
                        pv: item.value,
                    };
                });

                setChartData(transformedData);
            } catch (error) {
                console.error('Failed to fetch data:', error);
                toast.error('Failed to load chart data. Please try again.');
            } finally {
                setIsLoading(false);
            }
        };

        fetchData();
    }, [timePeriod, siteId]);

    const getXAxisTicks = (data) => {
        if (data.length <= 25) return data.map(d => d.name);

        const ticks = [];
        const totalPoints = data.length;
        ticks.push(data[0].name);

        const interval = Math.floor((totalPoints - 2) / 23);

        for (let i = 1; i < 24; i++) {
            const index = Math.min(Math.floor(i * interval) + 1, totalPoints - 1);
            ticks.push(data[index].name);
        }

        ticks.push(data[totalPoints - 1].name);

        return ticks;
    };

    const periodOptions = [
        {label: 'Hourly', value: 'hourly'},
        {label: 'Daily', value: 'daily'},
        {label: 'Weekly', value: 'weekly'},
        {label: 'Monthly', value: 'monthly'},
        {label: 'Yearly', value: 'yearly'},
    ];

    return (
        <>
            <div className="p-4">
                {isLoading ? (
                    <div className="mb-4">
                        <div className="flex justify-center mb-4">
                            <Skeleton.Button active size="large" style={{width: 300}}/>
                        </div>
                        <div style={{height: '20rem'}}>
                            <Skeleton active paragraph={{rows: 8}}/>
                        </div>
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
                        <div style={{height: '20rem', position: 'relative'}}>
                            <ResponsiveContainer width="100%" height="100%">
                                <LineChart
                                    data={chartData}
                                    margin={{
                                        top: 5,
                                        right: 0,
                                        left: 20,
                                        bottom: 50,
                                    }}
                                >
                                    <CartesianGrid strokeDasharray="3 3"/>
                                    <XAxis
                                        dataKey="name"
                                        animationDuration={3000}
                                        angle={-50}
                                        textAnchor="end"
                                        ticks={getXAxisTicks(chartData)}
                                        height={70}
                                        tick={{fontSize: 12}}
                                    />
                                    <YAxis animationDuration={3000}/>
                                    <Tooltip/>
                                    <Line
                                        type="monotone"
                                        dataKey="pv"
                                        stroke="#8884d8"
                                        activeDot={{r: 8}}
                                        name="Temperature"
                                        animationDuration={3000}
                                        animationEasing="ease-in-out"
                                    />
                                </LineChart>
                            </ResponsiveContainer>
                        </div>
                    </>
                ) : (
                    <div className="text-center py-4">Invalid site ID. Please check the URL.</div>
                )}
            </div>
        </>
    );
};

export default SiteDetailsReportTempChart;