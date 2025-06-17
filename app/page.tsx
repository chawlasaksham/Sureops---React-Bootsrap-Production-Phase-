'use client';

import { useState, useEffect } from 'react';

export default function Page() {
    const [currentPage, setCurrentPage] = useState('login');
    const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
    const [activeTab, setActiveTab] = useState('signin');
    const [rememberMe, setRememberMe] = useState(false);
    const [formData, setFormData] = useState({
        email: '',
        password: '',
        fullName: '',
        confirmPassword: '',
    });

    const handleInputChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (currentPage === 'login') {
            setCurrentPage('dashboard');
        } else if (currentPage === 'signup') {
            setCurrentPage('dashboard');
        }
    };

    const sidebarItems = [
        { icon: '💬', label: 'New Chat', id: 'newchat' },
        { icon: '📄', label: 'Upload Document', id: 'upload' },
        { icon: '🎤', label: 'Voice Recording', id: 'voice' },
        { icon: '📊', label: 'Dashboard', id: 'dashboard' },
        { icon: '📁', label: 'Projects', id: 'projects' },
        { icon: '💬', label: 'Chat Interface', id: 'chat' },
        { icon: '📋', label: 'Documents', id: 'documents' },
        { icon: '📜', label: 'History', id: 'history' },
        { icon: '⚙️', label: 'Voice Settings', id: 'settings' },
        { icon: '👤', label: 'Profile', id: 'profile' },
    ];

    const projects = [
        {
            id: 1,
            name: 'Financial Analysis Q4',
            description: 'Quarterly financial report analysis and insights',
            lastUpdated: '2 hours ago',
        },
        {
            id: 2,
            name: 'Market Research',
            description: 'Consumer behavior analysis for new product launch',
            lastUpdated: '1 day ago',
        },
        {
            id: 3,
            name: 'Legal Document Review',
            description: 'Contract analysis and compliance check',
            lastUpdated: '3 days ago',
        },
    ];

    const recentActivity = [
        { icon: '📄', text: 'Uploaded Financial Report', time: '2h ago', type: 'upload' },
        { icon: '💬', text: 'Started new conversation', time: '4h ago', type: 'chat' },
        { icon: '🎤', text: 'Voice command processed', time: '1d ago', type: 'voice' },
    ];

    const renderLogin = () => (
        <div
            className="min-h-screen bg-gray-50 flex items-center justify-center py-12 px-4"
            data-oid="1ihxydz"
        >
            <div className="max-w-md w-full" data-oid="a.1tk-x">
                {/* Logo */}
                <div className="text-center mb-8" data-oid="p23_xef">
                    <div
                        className="inline-flex items-center justify-center w-12 h-12 bg-blue-500 text-white rounded-lg mb-4"
                        data-oid="t._zsz5"
                    >
                        <span className="text-xl font-bold" data-oid="1t:6ykf">
                            C
                        </span>
                    </div>
                    <h2 className="text-2xl font-bold text-gray-900" data-oid="0s-wzw5">
                        CloudnSure
                    </h2>
                </div>

                {/* Card */}
                <div className="bg-white rounded-lg shadow-md p-6" data-oid="g7teqau">
                    <div className="text-center mb-6" data-oid="nb_92r-">
                        <h3 className="text-xl font-semibold text-gray-900" data-oid="_ujd.9q">
                            Welcome Back
                        </h3>
                        <p className="text-gray-600 text-sm mt-1" data-oid="0:-3yj7">
                            Sign in to your account
                        </p>
                    </div>

                    {/* Tabs */}
                    <div className="flex mb-6 bg-gray-100 rounded-lg p-1" data-oid="9_b9fmi">
                        <button
                            className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-colors ${
                                activeTab === 'signin'
                                    ? 'bg-white text-blue-600 shadow-sm'
                                    : 'text-gray-600 hover:text-gray-900'
                            }`}
                            onClick={() => setActiveTab('signin')}
                            data-oid="mwdvysu"
                        >
                            Sign In
                        </button>
                        <button
                            className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-colors ${
                                activeTab === 'signup'
                                    ? 'bg-white text-blue-600 shadow-sm'
                                    : 'text-gray-600 hover:text-gray-900'
                            }`}
                            onClick={() => {
                                setActiveTab('signup');
                                setCurrentPage('signup');
                            }}
                            data-oid="oc8fi87"
                        >
                            Sign Up
                        </button>
                    </div>

                    <form onSubmit={handleSubmit} data-oid=".:mp7kz">
                        <div className="mb-4" data-oid=".z9wl6b">
                            <label
                                className="block text-sm font-medium text-gray-700 mb-2"
                                data-oid="p3uau9n"
                            >
                                Email Address
                            </label>
                            <input
                                type="email"
                                name="email"
                                value={formData.email}
                                onChange={handleInputChange}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                placeholder="Enter your email address"
                                required
                                data-oid="wy7631t"
                            />
                        </div>

                        <div className="mb-4" data-oid="o:z54vg">
                            <label
                                className="block text-sm font-medium text-gray-700 mb-2"
                                data-oid="dp::2-j"
                            >
                                Password
                            </label>
                            <input
                                type="password"
                                name="password"
                                value={formData.password}
                                onChange={handleInputChange}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                placeholder="Enter your password"
                                required
                                data-oid="d-8_bq4"
                            />
                        </div>

                        <div className="flex items-center justify-between mb-6" data-oid="blx5_dr">
                            <label className="flex items-center" data-oid="n9_6x5p">
                                <input
                                    type="checkbox"
                                    checked={rememberMe}
                                    onChange={(e) => setRememberMe(e.target.checked)}
                                    className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                                    data-oid="y5e:xn8"
                                />

                                <span className="ml-2 text-sm text-gray-600" data-oid="eva-dq9">
                                    Remember me
                                </span>
                            </label>
                            <a
                                href="#"
                                className="text-sm text-blue-600 hover:text-blue-500"
                                data-oid="waozoz:"
                            >
                                Forgot password?
                            </a>
                        </div>

                        <button
                            type="submit"
                            className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors"
                            data-oid="k8bnpkh"
                        >
                            Sign In
                        </button>
                    </form>

                    <div className="mt-6" data-oid="9m9pv-j">
                        <div className="relative" data-oid="x55z:r3">
                            <div className="absolute inset-0 flex items-center" data-oid="dntmkjv">
                                <div
                                    className="w-full border-t border-gray-300"
                                    data-oid="2u9d9.z"
                                />
                            </div>
                            <div
                                className="relative flex justify-center text-sm"
                                data-oid="xe6f7hz"
                            >
                                <span className="px-2 bg-white text-gray-500" data-oid="l6gb2-l">
                                    Or continue with
                                </span>
                            </div>
                        </div>

                        <div className="mt-6 space-y-3" data-oid="ce.9n-o">
                            <button
                                className="w-full flex items-center justify-center px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50"
                                data-oid="::ae-_4"
                            >
                                <span className="mr-2" data-oid="0bsngd3">
                                    🔍
                                </span>
                                Continue with Google
                            </button>
                            <button
                                className="w-full flex items-center justify-center px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50"
                                data-oid="cwlqv.1"
                            >
                                <span className="mr-2" data-oid="13jxz_.">
                                    ⚫
                                </span>
                                Continue with GitHub
                            </button>
                        </div>
                    </div>

                    <p className="mt-6 text-center text-xs text-gray-500" data-oid="10tn.r5">
                        By continuing with social login, you agree to our{' '}
                        <a
                            href="#"
                            className="text-blue-600 hover:text-blue-500"
                            data-oid="-:oejrl"
                        >
                            Terms of Service
                        </a>{' '}
                        and{' '}
                        <a
                            href="#"
                            className="text-blue-600 hover:text-blue-500"
                            data-oid="90ai94x"
                        >
                            Privacy Policy
                        </a>
                    </p>
                </div>

                <p className="mt-8 text-center text-xs text-gray-400" data-oid="5sk0vm7">
                    © 2024 DocuAI. All rights reserved.
                </p>
            </div>
        </div>
    );

    const renderSignup = () => (
        <div
            className="min-h-screen bg-gray-50 flex items-center justify-center py-12 px-4"
            data-oid="ezrhjb0"
        >
            <div className="max-w-md w-full" data-oid="sdoj.6p">
                {/* Logo */}
                <div className="text-center mb-8" data-oid="-un1qnp">
                    <div
                        className="inline-flex items-center justify-center w-12 h-12 bg-blue-500 text-white rounded-lg mb-4"
                        data-oid="w165_mu"
                    >
                        <span className="text-xl font-bold" data-oid="8fp5plr">
                            C
                        </span>
                    </div>
                    <h2 className="text-2xl font-bold text-gray-900" data-oid=".wj.5an">
                        CloudnSure
                    </h2>
                </div>

                {/* Card */}
                <div className="bg-white rounded-lg shadow-md p-6" data-oid="kir3r2h">
                    <div className="text-center mb-6" data-oid="hmtobho">
                        <h3 className="text-xl font-semibold text-gray-900" data-oid="7o96q4d">
                            Create Account
                        </h3>
                        <p className="text-gray-600 text-sm mt-1" data-oid="-oti63h">
                            Join DocuAI and start chatting with your documents
                        </p>
                    </div>

                    {/* Tabs */}
                    <div className="flex mb-6 bg-gray-100 rounded-lg p-1" data-oid="ie-73_w">
                        <button
                            className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-colors ${
                                activeTab === 'signin'
                                    ? 'bg-white text-blue-600 shadow-sm'
                                    : 'text-gray-600 hover:text-gray-900'
                            }`}
                            onClick={() => {
                                setActiveTab('signin');
                                setCurrentPage('login');
                            }}
                            data-oid="fz8r8_."
                        >
                            Sign In
                        </button>
                        <button
                            className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-colors ${
                                activeTab === 'signup'
                                    ? 'bg-white text-blue-600 shadow-sm'
                                    : 'text-gray-600 hover:text-gray-900'
                            }`}
                            onClick={() => setActiveTab('signup')}
                            data-oid="ysagk4:"
                        >
                            Sign Up
                        </button>
                    </div>

                    <form onSubmit={handleSubmit} data-oid="3e4irmg">
                        <div className="mb-4" data-oid="vqbld7c">
                            <label
                                className="block text-sm font-medium text-gray-700 mb-2"
                                data-oid="gc.x.41"
                            >
                                Full Name
                            </label>
                            <input
                                type="text"
                                name="fullName"
                                value={formData.fullName}
                                onChange={handleInputChange}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                placeholder="Enter your full name"
                                required
                                data-oid="j5m0.e_"
                            />
                        </div>

                        <div className="mb-4" data-oid="jj87:x0">
                            <label
                                className="block text-sm font-medium text-gray-700 mb-2"
                                data-oid="yf46ti1"
                            >
                                Email Address
                            </label>
                            <input
                                type="email"
                                name="email"
                                value={formData.email}
                                onChange={handleInputChange}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                placeholder="Enter your email address"
                                required
                                data-oid="-1x.usg"
                            />
                        </div>

                        <div className="mb-4" data-oid="ghhyc.0">
                            <label
                                className="block text-sm font-medium text-gray-700 mb-2"
                                data-oid="0q5pid3"
                            >
                                Password
                            </label>
                            <input
                                type="password"
                                name="password"
                                value={formData.password}
                                onChange={handleInputChange}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                placeholder="Create a strong password"
                                required
                                data-oid="yvkp5hp"
                            />
                        </div>

                        <div className="mb-6" data-oid="6x805:c">
                            <label
                                className="block text-sm font-medium text-gray-700 mb-2"
                                data-oid="_n.qlp_"
                            >
                                Confirm Password
                            </label>
                            <input
                                type="password"
                                name="confirmPassword"
                                value={formData.confirmPassword}
                                onChange={handleInputChange}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                placeholder="Confirm your password"
                                required
                                data-oid="ylykh_8"
                            />
                        </div>

                        <button
                            type="submit"
                            className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors"
                            data-oid="e6bow2e"
                        >
                            Create Account
                        </button>
                    </form>

                    <div className="mt-6" data-oid="cl5_pmi">
                        <div className="relative" data-oid="elmsm_d">
                            <div className="absolute inset-0 flex items-center" data-oid="mmj5s2.">
                                <div
                                    className="w-full border-t border-gray-300"
                                    data-oid="-ta9g-c"
                                />
                            </div>
                            <div
                                className="relative flex justify-center text-sm"
                                data-oid="bmyy8z-"
                            >
                                <span className="px-2 bg-white text-gray-500" data-oid="hl8:.mm">
                                    Or continue with
                                </span>
                            </div>
                        </div>

                        <div className="mt-6 space-y-3" data-oid="zqrswv0">
                            <button
                                className="w-full flex items-center justify-center px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50"
                                data-oid="hlhxorm"
                            >
                                <span className="mr-2" data-oid="s4z8bza">
                                    🔍
                                </span>
                                Continue with Google
                            </button>
                            <button
                                className="w-full flex items-center justify-center px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50"
                                data-oid="opq83h-"
                            >
                                <span className="mr-2" data-oid="0j0bq6s">
                                    ⚫
                                </span>
                                Continue with GitHub
                            </button>
                        </div>
                    </div>

                    <p className="mt-6 text-center text-xs text-gray-500" data-oid="dyx__di">
                        By continuing with social login, you agree to our{' '}
                        <a
                            href="#"
                            className="text-blue-600 hover:text-blue-500"
                            data-oid="1wdvc3t"
                        >
                            Terms of Service
                        </a>{' '}
                        and{' '}
                        <a
                            href="#"
                            className="text-blue-600 hover:text-blue-500"
                            data-oid="itg:8.b"
                        >
                            Privacy Policy
                        </a>
                    </p>
                </div>

                <p className="mt-8 text-center text-xs text-gray-400" data-oid="mon33m1">
                    © 2024 DocuAI. All rights reserved.
                </p>
            </div>
        </div>
    );

    const renderDashboard = () => (
        <div className="min-h-screen bg-gray-50 flex" data-oid="8mmjhrs">
            {/* Sidebar */}
            <div
                className={`bg-white shadow-lg transition-all duration-300 ${sidebarCollapsed ? 'w-16' : 'w-64'}`}
                data-oid="zq0szqz"
            >
                <div className="p-4" data-oid="yj_-j63">
                    <div className="flex items-center justify-between" data-oid="xvucwzk">
                        <div
                            className={`flex items-center ${sidebarCollapsed ? 'justify-center' : ''}`}
                            data-oid="two1v3j"
                        >
                            <div
                                className="w-8 h-8 bg-blue-500 text-white rounded-lg flex items-center justify-center"
                                data-oid="ig6lb1u"
                            >
                                <span className="text-sm font-bold" data-oid="r34it_b">
                                    C
                                </span>
                            </div>
                            {!sidebarCollapsed && (
                                <span
                                    className="ml-2 text-lg font-semibold text-gray-900"
                                    data-oid="8lg8q7g"
                                >
                                    CloudnSure
                                </span>
                            )}
                        </div>
                        <button
                            onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
                            className="p-1 rounded-md hover:bg-gray-100"
                            data-oid="9wllcwy"
                        >
                            <span className="text-gray-500" data-oid="9c.yzxn">
                                ☰
                            </span>
                        </button>
                    </div>
                </div>

                <nav className="mt-8" data-oid="bqhoaqp">
                    <div className="px-4 space-y-2" data-oid="u3-5l:2">
                        {sidebarItems.map((item) => (
                            <button
                                key={item.id}
                                onClick={() => setCurrentPage(item.id)}
                                className={`w-full flex items-center px-3 py-2 text-sm font-medium rounded-md transition-colors ${
                                    currentPage === item.id
                                        ? 'bg-blue-100 text-blue-700'
                                        : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
                                }`}
                                data-oid="7qjss1e"
                            >
                                <span className="text-lg" data-oid="..34v_m">
                                    {item.icon}
                                </span>
                                {!sidebarCollapsed && (
                                    <span className="ml-3" data-oid="td_jsq5">
                                        {item.label}
                                    </span>
                                )}
                                {item.id === 'chat' && !sidebarCollapsed && (
                                    <span
                                        className="ml-auto bg-blue-500 text-white text-xs rounded-full px-2 py-1"
                                        data-oid="igc4w_g"
                                    >
                                        3
                                    </span>
                                )}
                            </button>
                        ))}
                    </div>
                </nav>
            </div>

            {/* Main Content */}
            <div className="flex-1 overflow-hidden" data-oid="gs8jj-n">
                {/* Header */}
                <header className="bg-white shadow-sm border-b border-gray-200" data-oid="rdiln-7">
                    <div className="px-6 py-4 flex items-center justify-between" data-oid="1yn4b-a">
                        <div data-oid=":h35175">
                            <h1 className="text-2xl font-bold text-gray-900" data-oid="frn8y_f">
                                Welcome back! 👋
                            </h1>
                            <p className="text-gray-600" data-oid="sopf3kd">
                                Ready to explore your documents with AI assistance
                            </p>
                        </div>
                        <div className="flex items-center space-x-4" data-oid="8vwx30q">
                            <div className="relative" data-oid="2kbmhzg">
                                <span
                                    className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full px-1"
                                    data-oid="r3vb4cm"
                                >
                                    3
                                </span>
                                <button
                                    className="p-2 text-gray-400 hover:text-gray-600"
                                    data-oid="kxssx-y"
                                >
                                    🔔
                                </button>
                            </div>
                            <div className="flex items-center space-x-2" data-oid="vuvpgew">
                                <div
                                    className="w-8 h-8 bg-blue-500 text-white rounded-full flex items-center justify-center"
                                    data-oid="74qcpza"
                                >
                                    <span className="text-sm font-medium" data-oid="fq49zlt">
                                        AU
                                    </span>
                                </div>
                                <span
                                    className="text-sm font-medium text-gray-700"
                                    data-oid="at_pwgj"
                                >
                                    Admin User
                                </span>
                            </div>
                        </div>
                    </div>
                </header>

                {/* Dashboard Content */}
                <main className="p-6" data-oid="lrgj-7c">
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6" data-oid="4m_zb2.">
                        {/* Upload Section */}
                        <div className="lg:col-span-2" data-oid="ev5rq16">
                            <div className="bg-white rounded-lg shadow-sm p-6" data-oid="z3i.xy.">
                                <div
                                    className="flex items-center justify-between mb-4"
                                    data-oid="pgp-v.:"
                                >
                                    <h2
                                        className="text-lg font-semibold text-gray-900"
                                        data-oid="zjr6a5o"
                                    >
                                        Upload Documents
                                    </h2>
                                    <button
                                        className="text-blue-600 hover:text-blue-500 text-sm font-medium"
                                        data-oid="zjm.5wz"
                                    >
                                        Manage All
                                    </button>
                                </div>

                                <div
                                    className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-gray-400 transition-colors"
                                    data-oid="q2i3ahk"
                                >
                                    <div className="text-4xl text-gray-400 mb-4" data-oid="173-1w8">
                                        📄
                                    </div>
                                    <h3
                                        className="text-lg font-medium text-gray-900 mb-2"
                                        data-oid="vr6hx3-"
                                    >
                                        Drop your documents here
                                    </h3>
                                    <p className="text-gray-600 mb-4" data-oid="wke0-jt">
                                        or click to browse your files
                                    </p>
                                    <button
                                        className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors"
                                        data-oid="3glsklq"
                                    >
                                        Choose Files
                                    </button>
                                    <p className="text-xs text-gray-500 mt-4" data-oid="3i.k05h">
                                        Supported formats: PDF, DOC, TXT, DOCX, CSV, XLSX
                                    </p>
                                </div>
                            </div>

                            {/* Action Buttons */}
                            <div
                                className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6"
                                data-oid="1ev7wcc"
                            >
                                <div
                                    className="bg-white rounded-lg shadow-sm p-4 hover:shadow-md transition-shadow cursor-pointer"
                                    data-oid="-te-tn6"
                                >
                                    <div className="flex items-center" data-oid="a75eqd8">
                                        <div
                                            className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center"
                                            data-oid="vw5wb.r"
                                        >
                                            <span
                                                className="text-blue-600 text-lg"
                                                data-oid="..j7pna"
                                            >
                                                💬
                                            </span>
                                        </div>
                                        <div className="ml-3" data-oid="vxllvw9">
                                            <h3
                                                className="font-medium text-gray-900"
                                                data-oid="b9s9vh0"
                                            >
                                                Start New Chat
                                            </h3>
                                            <p className="text-sm text-gray-600" data-oid="5od2saa">
                                                Begin AI conversation
                                            </p>
                                        </div>
                                    </div>
                                </div>

                                <div
                                    className="bg-white rounded-lg shadow-sm p-4 hover:shadow-md transition-shadow cursor-pointer"
                                    data-oid="dqlpa1s"
                                >
                                    <div className="flex items-center" data-oid="5zkihkt">
                                        <div
                                            className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center"
                                            data-oid="54798b0"
                                        >
                                            <span
                                                className="text-green-600 text-lg"
                                                data-oid="5fn7-hm"
                                            >
                                                📄
                                            </span>
                                        </div>
                                        <div className="ml-3" data-oid="u5td623">
                                            <h3
                                                className="font-medium text-gray-900"
                                                data-oid="v:k7a6n"
                                            >
                                                Upload Documents
                                            </h3>
                                            <p className="text-sm text-gray-600" data-oid="-yl5-dj">
                                                Add new files
                                            </p>
                                        </div>
                                    </div>
                                </div>

                                <div
                                    className="bg-white rounded-lg shadow-sm p-4 hover:shadow-md transition-shadow cursor-pointer"
                                    data-oid="o7pj7cr"
                                >
                                    <div className="flex items-center" data-oid="r7_1rrd">
                                        <div
                                            className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center"
                                            data-oid="gxzi1pj"
                                        >
                                            <span
                                                className="text-purple-600 text-lg"
                                                data-oid="txhrzcp"
                                            >
                                                📜
                                            </span>
                                        </div>
                                        <div className="ml-3" data-oid="qtgdbor">
                                            <h3
                                                className="font-medium text-gray-900"
                                                data-oid=".g7e.8z"
                                            >
                                                View History
                                            </h3>
                                            <p className="text-sm text-gray-600" data-oid="bjm_9qc">
                                                Past conversations
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Recent Activity */}
                            <div
                                className="bg-white rounded-lg shadow-sm p-6 mt-6"
                                data-oid="8xq1.-9"
                            >
                                <div
                                    className="flex items-center justify-between mb-4"
                                    data-oid=".61zrus"
                                >
                                    <h2
                                        className="text-lg font-semibold text-gray-900"
                                        data-oid="qyzxb3d"
                                    >
                                        Recent Activity
                                    </h2>
                                    <button
                                        className="text-blue-600 hover:text-blue-500 text-sm font-medium"
                                        data-oid="8wxs.zg"
                                    >
                                        View All
                                    </button>
                                </div>

                                <div className="space-y-4" data-oid="etbdfcm">
                                    {recentActivity.map((activity, index) => (
                                        <div
                                            key={index}
                                            className="flex items-center"
                                            data-oid="170s:an"
                                        >
                                            <div
                                                className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center"
                                                data-oid=":44_iag"
                                            >
                                                <span className="text-sm" data-oid=":p9:fz3">
                                                    {activity.icon}
                                                </span>
                                            </div>
                                            <div className="ml-3 flex-1" data-oid="2iv494:">
                                                <p
                                                    className="text-sm font-medium text-gray-900"
                                                    data-oid="0bh98wj"
                                                >
                                                    {activity.text}
                                                </p>
                                                <p
                                                    className="text-xs text-gray-500"
                                                    data-oid="8ga1ki-"
                                                >
                                                    {activity.time}
                                                </p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Stats Sidebar */}
                        <div className="space-y-6" data-oid="qvcza8s">
                            <div className="bg-white rounded-lg shadow-sm p-6" data-oid="b6nillh">
                                <h2
                                    className="text-lg font-semibold text-gray-900 mb-4"
                                    data-oid="t7rshc-"
                                >
                                    Quick Stats
                                </h2>

                                <div className="space-y-4" data-oid="3t7a6yf">
                                    <div
                                        className="flex justify-between items-center"
                                        data-oid="i9oa6.p"
                                    >
                                        <span className="text-sm text-gray-600" data-oid="-a5kbgo">
                                            Total Documents
                                        </span>
                                        <span
                                            className="text-lg font-semibold text-gray-900"
                                            data-oid="wtpjh4f"
                                        >
                                            47
                                        </span>
                                    </div>
                                    <div
                                        className="flex justify-between items-center"
                                        data-oid="k_d0sd2"
                                    >
                                        <span className="text-sm text-gray-600" data-oid="v5c6fc4">
                                            Conversations
                                        </span>
                                        <span
                                            className="text-lg font-semibold text-gray-900"
                                            data-oid="01roacn"
                                        >
                                            23
                                        </span>
                                    </div>
                                    <div
                                        className="flex justify-between items-center"
                                        data-oid="7gzfq1."
                                    >
                                        <span className="text-sm text-gray-600" data-oid="vbyrzmw">
                                            Response Time
                                        </span>
                                        <span
                                            className="text-lg font-semibold text-gray-900"
                                            data-oid="l.1u9pq"
                                        >
                                            2.3s
                                        </span>
                                    </div>
                                    <div
                                        className="flex justify-between items-center"
                                        data-oid="nctm26y"
                                    >
                                        <span className="text-sm text-gray-600" data-oid="mo0d:ec">
                                            Success Rate
                                        </span>
                                        <span
                                            className="text-lg font-semibold text-green-600"
                                            data-oid="6_5gh_m"
                                        >
                                            98.5%
                                        </span>
                                    </div>
                                </div>
                            </div>

                            <div className="bg-white rounded-lg shadow-sm p-6" data-oid=".bvjdoq">
                                <h2
                                    className="text-lg font-semibold text-gray-900 mb-4"
                                    data-oid="aiw5hr-"
                                >
                                    AI Assistant
                                </h2>

                                <div className="flex items-center mb-3" data-oid="ngdwbgm">
                                    <div
                                        className="w-2 h-2 bg-green-500 rounded-full mr-2"
                                        data-oid="-z7dzms"
                                    ></div>
                                    <span
                                        className="text-sm font-medium text-gray-900"
                                        data-oid="gr.evm3"
                                    >
                                        Online & Ready
                                    </span>
                                </div>

                                <div className="text-sm text-gray-600 space-y-1" data-oid="0msm3-5">
                                    <p data-oid="y7lnhgo">Response time: 2-4s</p>
                                    <p data-oid="u_4kpcm">Model Version: GPT-4 Turbo</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </main>
            </div>
        </div>
    );

    const renderProjects = () => (
        <div className="min-h-screen bg-gray-50 flex" data-oid="994w2sf">
            {/* Sidebar */}
            <div
                className={`bg-white shadow-lg transition-all duration-300 ${sidebarCollapsed ? 'w-16' : 'w-64'}`}
                data-oid="v6mk9z_"
            >
                <div className="p-4" data-oid="iwpxmry">
                    <div className="flex items-center justify-between" data-oid="rrk9p0g">
                        <div
                            className={`flex items-center ${sidebarCollapsed ? 'justify-center' : ''}`}
                            data-oid="_5_qlw0"
                        >
                            <div
                                className="w-8 h-8 bg-blue-500 text-white rounded-lg flex items-center justify-center"
                                data-oid="i.k7yal"
                            >
                                <span className="text-sm font-bold" data-oid="7a.1r0z">
                                    C
                                </span>
                            </div>
                            {!sidebarCollapsed && (
                                <span
                                    className="ml-2 text-lg font-semibold text-gray-900"
                                    data-oid="cogjfv8"
                                >
                                    CloudnSure
                                </span>
                            )}
                        </div>
                        <button
                            onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
                            className="p-1 rounded-md hover:bg-gray-100"
                            data-oid="3pz.5zm"
                        >
                            <span className="text-gray-500" data-oid="l7o:ie4">
                                ☰
                            </span>
                        </button>
                    </div>
                </div>

                <div className="px-4 mb-6" data-oid="quick-actions">
                    <h3
                        className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3"
                        data-oid="zt5i1k."
                    >
                        QUICK ACTIONS
                    </h3>
                    <div className="space-y-2" data-oid="b_k-6d:">
                        <button
                            className="w-full flex items-center px-3 py-2 text-sm text-gray-600 hover:bg-gray-100 rounded-md"
                            data-oid="3k3:a90"
                        >
                            <span className="text-lg mr-3" data-oid="d6y2tn6">
                                💬
                            </span>
                            {!sidebarCollapsed && <span data-oid="zssm3ji">New Chat</span>}
                        </button>
                        <button
                            className="w-full flex items-center px-3 py-2 text-sm text-gray-600 hover:bg-gray-100 rounded-md"
                            data-oid="co9zon6"
                        >
                            <span className="text-lg mr-3" data-oid="hog_24.">
                                📄
                            </span>
                            {!sidebarCollapsed && <span data-oid="ueqj3yt">Upload Document</span>}
                        </button>
                        <button
                            className="w-full flex items-center px-3 py-2 text-sm text-gray-600 hover:bg-gray-100 rounded-md"
                            data-oid="4:0-nx."
                        >
                            <span className="text-lg mr-3" data-oid=".xa9dbw">
                                🎤
                            </span>
                            {!sidebarCollapsed && <span data-oid="4h34dza">Voice Recording</span>}
                        </button>
                    </div>
                </div>

                <nav className="mt-8" data-oid="e6ifb1t">
                    <div className="px-4 space-y-2" data-oid="bnr5pif">
                        {sidebarItems.slice(3).map((item) => (
                            <button
                                key={item.id}
                                onClick={() => setCurrentPage(item.id)}
                                className={`w-full flex items-center px-3 py-2 text-sm font-medium rounded-md transition-colors ${
                                    currentPage === item.id
                                        ? 'bg-blue-100 text-blue-700'
                                        : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
                                }`}
                                data-oid="ps_5x_1"
                            >
                                <span className="text-lg" data-oid="gkd1s6_">
                                    {item.icon}
                                </span>
                                {!sidebarCollapsed && (
                                    <span className="ml-3" data-oid="gmh6zi3">
                                        {item.label}
                                    </span>
                                )}
                                {item.id === 'chat' && !sidebarCollapsed && (
                                    <span
                                        className="ml-auto bg-blue-500 text-white text-xs rounded-full px-2 py-1"
                                        data-oid="d8hie8w"
                                    >
                                        3
                                    </span>
                                )}
                            </button>
                        ))}
                    </div>
                </nav>

                <div className="absolute bottom-4 left-4 right-4" data-oid="ai-assistant">
                    {!sidebarCollapsed && (
                        <div
                            className="bg-green-50 border border-green-200 rounded-lg p-3"
                            data-oid="c_qkm32"
                        >
                            <div className="flex items-center mb-2" data-oid="piz0-76">
                                <div
                                    className="w-2 h-2 bg-green-500 rounded-full mr-2"
                                    data-oid="6tnpero"
                                ></div>
                                <span
                                    className="text-sm font-medium text-green-800"
                                    data-oid="eg03-u3"
                                >
                                    AI Assistant
                                </span>
                            </div>
                            <p className="text-xs text-green-600" data-oid="y-6:3f.">
                                Online & Ready
                            </p>
                        </div>
                    )}
                </div>
            </div>

            {/* Main Content */}
            <div className="flex-1 overflow-hidden" data-oid="ctdpxr0">
                {/* Header */}
                <header className="bg-white shadow-sm border-b border-gray-200" data-oid="24c6t3.">
                    <div className="px-6 py-4 flex items-center justify-between" data-oid="8yl5h2u">
                        <div data-oid="3xdf:uv">
                            <h1 className="text-2xl font-bold text-gray-900" data-oid="1qo03d1">
                                Projects
                            </h1>
                        </div>
                        <button
                            className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors"
                            data-oid="upl:ufd"
                        >
                            Create New
                        </button>
                    </div>
                </header>

                {/* Stats Cards */}
                <div className="px-6 py-4 bg-white border-b border-gray-200" data-oid="jvek3cl">
                    <div className="flex space-x-6" data-oid="f.8tswc">
                        <div className="flex flex-col items-center" data-oid="j3fi3d5">
                            <div className="text-2xl font-bold text-gray-900" data-oid="z08ksu5">
                                4
                            </div>
                            <div className="text-sm text-gray-500" data-oid="b_xmzx.">
                                In Progress
                            </div>
                            <div className="text-xs text-orange-500" data-oid="1cd00b0">
                                +2
                            </div>
                        </div>
                        <div className="flex flex-col items-center" data-oid="45srz-v">
                            <div className="text-2xl font-bold text-gray-900" data-oid="x4_7wso">
                                1
                            </div>
                            <div className="text-sm text-gray-500" data-oid="v.9mr7r">
                                On Hold
                            </div>
                            <div className="text-xs text-green-500" data-oid="--b1law">
                                -3
                            </div>
                        </div>
                        <div className="flex flex-col items-center" data-oid="06ykok8">
                            <div className="text-2xl font-bold text-gray-900" data-oid="pybxmkn">
                                1
                            </div>
                            <div className="text-sm text-gray-500" data-oid="2clf4:a">
                                Drafts
                            </div>
                        </div>
                        <div className="flex flex-col items-center" data-oid="wl82tx3">
                            <div className="text-2xl font-bold text-gray-900" data-oid="s_h2l62">
                                2
                            </div>
                            <div className="text-sm text-gray-500" data-oid=":p1cln5">
                                Completed
                            </div>
                            <div className="text-xs text-green-500" data-oid="rt19kbc">
                                +21
                            </div>
                        </div>
                        <div
                            className="flex flex-col items-center bg-blue-600 text-white px-4 py-2 rounded-lg"
                            data-oid="nmodtwe"
                        >
                            <div className="text-2xl font-bold" data-oid="o8:aetf">
                                8
                            </div>
                            <div className="text-sm" data-oid="nfn7g-4">
                                All
                            </div>
                        </div>
                    </div>
                </div>

                {/* Search and Filters */}
                <div className="px-6 py-4 bg-white border-b border-gray-200" data-oid="2fm-dpb">
                    <div className="flex items-center justify-between" data-oid="n_4umvz">
                        <div className="flex items-center space-x-4" data-oid=":of5dxu">
                            <div className="relative" data-oid="7ip8z4b">
                                <input
                                    type="text"
                                    placeholder="Search"
                                    className="pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                    data-oid="vv5rzy8"
                                />

                                <span
                                    className="absolute left-3 top-2.5 text-gray-400"
                                    data-oid="301unfp"
                                >
                                    🔍
                                </span>
                            </div>
                            <select
                                className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                data-oid="y02ay:a"
                            >
                                <option data-oid="yx:vbxp">All status</option>
                                <option data-oid="s52132:">In Progress</option>
                                <option data-oid="z11uac8">On Hold</option>
                                <option data-oid="nlj3fg0">Completed</option>
                                <option data-oid=":82iuw-">Draft</option>
                            </select>
                            <button
                                className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700"
                                data-oid="egj472q"
                            >
                                Search
                            </button>
                            <button
                                className="text-blue-600 hover:text-blue-700"
                                data-oid="fksta3i"
                            >
                                Advanced search
                            </button>
                        </div>
                        <div className="flex items-center space-x-2" data-oid="y9_k8.1">
                            <button
                                className="p-2 border border-gray-300 rounded-md hover:bg-gray-50"
                                data-oid="dqo6ith"
                            >
                                <span className="text-gray-600" data-oid="qg78v-r">
                                    ⊞
                                </span>
                            </button>
                            <button
                                className="p-2 border border-gray-300 rounded-md hover:bg-gray-50"
                                data-oid="pna1onn"
                            >
                                <span className="text-gray-600" data-oid="8g8z-n1">
                                    ☰
                                </span>
                            </button>
                        </div>
                    </div>
                </div>

                {/* Projects Table */}
                <main className="p-6" data-oid="o_oru0u">
                    <div
                        className="bg-white rounded-lg shadow-sm overflow-hidden"
                        data-oid="rprfvr:"
                    >
                        <table className="w-full" data-oid="a76bb3k">
                            <thead
                                className="bg-gray-50 border-b border-gray-200"
                                data-oid="l.pn37a"
                            >
                                <tr data-oid="fu6:1b-">
                                    <th
                                        className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                                        data-oid="rk23mue"
                                    >
                                        Project Number
                                    </th>
                                    <th
                                        className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                                        data-oid="wyg35m3"
                                    >
                                        Name
                                    </th>
                                    <th
                                        className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                                        data-oid="475:4a0"
                                    >
                                        Due Date
                                    </th>
                                    <th
                                        className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                                        data-oid="xez0i-i"
                                    >
                                        Lead
                                    </th>
                                    <th
                                        className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                                        data-oid="zbgj_a9"
                                    >
                                        Location
                                    </th>
                                    <th
                                        className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                                        data-oid=".hdkj9."
                                    >
                                        Status
                                    </th>
                                    <th
                                        className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                                        data-oid="t:_c5pq"
                                    >
                                        Actions
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="bg-white divide-y divide-gray-200" data-oid="ifx7q80">
                                <tr className="hover:bg-gray-50" data-oid="5vlegfp">
                                    <td className="px-6 py-4 whitespace-nowrap" data-oid="9.fm-2w">
                                        <button
                                            className="text-blue-600 hover:text-blue-800 font-medium"
                                            data-oid="ewjlgcu"
                                        >
                                            #20256204-123
                                        </button>
                                    </td>
                                    <td
                                        className="px-6 py-4 whitespace-nowrap text-sm text-gray-900"
                                        data-oid="ac.n_-p"
                                    >
                                        Opening Session 4
                                    </td>
                                    <td
                                        className="px-6 py-4 whitespace-nowrap text-sm text-gray-900"
                                        data-oid="3gv.hty"
                                    >
                                        07/05/2023
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap" data-oid="ly_jw2n">
                                        <div className="flex items-center" data-oid="-4g.r1.">
                                            <div
                                                className="w-6 h-6 bg-yellow-400 rounded-full mr-2"
                                                data-oid="o6-jhzy"
                                            ></div>
                                            <span
                                                className="text-sm text-gray-900"
                                                data-oid="5ntyxko"
                                            >
                                                Maria Houselight
                                            </span>
                                        </div>
                                    </td>
                                    <td
                                        className="px-6 py-4 whitespace-nowrap text-sm text-gray-900"
                                        data-oid="4qpev9s"
                                    >
                                        London, UK
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap" data-oid="c02wy0a">
                                        <span
                                            className="px-2 py-1 text-xs font-medium bg-green-100 text-green-800 rounded-full"
                                            data-oid="2zkramw"
                                        >
                                            In Progress
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap" data-oid="5n0ues4">
                                        <button
                                            className="text-blue-600 hover:text-blue-800 text-sm"
                                            data-oid="r-8rh5i"
                                        >
                                            View Details
                                        </button>
                                    </td>
                                </tr>
                                <tr className="hover:bg-gray-50" data-oid="fgshxnc">
                                    <td className="px-6 py-4 whitespace-nowrap" data-oid="-019:hy">
                                        <button
                                            className="text-blue-600 hover:text-blue-800 font-medium"
                                            data-oid="zong4c4"
                                        >
                                            #20364312-987
                                        </button>
                                    </td>
                                    <td
                                        className="px-6 py-4 whitespace-nowrap text-sm text-gray-900"
                                        data-oid="x13m514"
                                    >
                                        Park Residence
                                    </td>
                                    <td
                                        className="px-6 py-4 whitespace-nowrap text-sm text-gray-900"
                                        data-oid="lq.tfb6"
                                    >
                                        26/10/2023
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap" data-oid="tiz22n5">
                                        <div className="flex items-center" data-oid="k_zrl7l">
                                            <div
                                                className="w-6 h-6 bg-orange-400 rounded-full mr-2"
                                                data-oid="rx.g:e:"
                                            ></div>
                                            <span
                                                className="text-sm text-gray-900"
                                                data-oid="mtt:6n:"
                                            >
                                                Duong Hai
                                            </span>
                                        </div>
                                    </td>
                                    <td
                                        className="px-6 py-4 whitespace-nowrap text-sm text-gray-900"
                                        data-oid="doxo-j2"
                                    >
                                        New York, USA
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap" data-oid="dn1tzlx">
                                        <span
                                            className="px-2 py-1 text-xs font-medium bg-green-100 text-green-800 rounded-full"
                                            data-oid="syyj4rp"
                                        >
                                            In Progress
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap" data-oid="vkmns:-">
                                        <button
                                            className="text-blue-600 hover:text-blue-800 text-sm"
                                            data-oid="evqo6hh"
                                        >
                                            View Details
                                        </button>
                                    </td>
                                </tr>
                                <tr className="hover:bg-gray-50" data-oid="zyoz:_e">
                                    <td className="px-6 py-4 whitespace-nowrap" data-oid="dt0d94.">
                                        <button
                                            className="text-blue-600 hover:text-blue-800 font-medium"
                                            data-oid="a2uc9r2"
                                        >
                                            #20352763-314
                                        </button>
                                    </td>
                                    <td
                                        className="px-6 py-4 whitespace-nowrap text-sm text-gray-900"
                                        data-oid="to86vz_"
                                    >
                                        CP - Coco Palms
                                    </td>
                                    <td
                                        className="px-6 py-4 whitespace-nowrap text-sm text-gray-900"
                                        data-oid="vqzzm_a"
                                    >
                                        16/08/2023
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap" data-oid="zympiy0">
                                        <div className="flex items-center" data-oid="3zrpj65">
                                            <div
                                                className="w-6 h-6 bg-orange-600 rounded-full mr-2"
                                                data-oid="zcphu-m"
                                            ></div>
                                            <span
                                                className="text-sm text-gray-900"
                                                data-oid="qxd1df8"
                                            >
                                                Theresa Murphy
                                            </span>
                                        </div>
                                    </td>
                                    <td
                                        className="px-6 py-4 whitespace-nowrap text-sm text-gray-900"
                                        data-oid="r65bt9h"
                                    >
                                        Miami, USA
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap" data-oid="a-0-bmz">
                                        <span
                                            className="px-2 py-1 text-xs font-medium bg-gray-100 text-gray-800 rounded-full"
                                            data-oid="5nqhv49"
                                        >
                                            Draft
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap" data-oid="i8.3-f:">
                                        <button
                                            className="text-blue-600 hover:text-blue-800 text-sm"
                                            data-oid="6i.--w1"
                                        >
                                            View Details
                                        </button>
                                    </td>
                                </tr>
                                <tr className="hover:bg-gray-50" data-oid="xoahsdt">
                                    <td className="px-6 py-4 whitespace-nowrap" data-oid="fv8n4cs">
                                        <button
                                            className="text-blue-600 hover:text-blue-800 font-medium"
                                            data-oid="eo88o6d"
                                        >
                                            #20335162-921
                                        </button>
                                    </td>
                                    <td
                                        className="px-6 py-4 whitespace-nowrap text-sm text-gray-900"
                                        data-oid="66:-da1"
                                    >
                                        MA - Mapletree Arc
                                    </td>
                                    <td
                                        className="px-6 py-4 whitespace-nowrap text-sm text-gray-900"
                                        data-oid="2n:n19f"
                                    >
                                        28/10/2023
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap" data-oid="eyz.ogh">
                                        <div className="flex items-center" data-oid="7of.lel">
                                            <div
                                                className="w-6 h-6 bg-gray-800 rounded-full mr-2"
                                                data-oid="coonmr5"
                                            ></div>
                                            <span
                                                className="text-sm text-gray-900"
                                                data-oid="dso05wm"
                                            >
                                                Melissa Morris
                                            </span>
                                        </div>
                                    </td>
                                    <td
                                        className="px-6 py-4 whitespace-nowrap text-sm text-gray-900"
                                        data-oid="k2b8rhi"
                                    >
                                        Seattle, USA
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap" data-oid="b5ij707">
                                        <span
                                            className="px-2 py-1 text-xs font-medium bg-blue-100 text-blue-800 rounded-full"
                                            data-oid="w9ej5e-"
                                        >
                                            Completed
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap" data-oid="t4jlqgg">
                                        <button
                                            className="text-blue-600 hover:text-blue-800 text-sm"
                                            data-oid="lej56ff"
                                        >
                                            View Details
                                        </button>
                                    </td>
                                </tr>
                                <tr className="hover:bg-gray-50" data-oid="r4e0hg3">
                                    <td className="px-6 py-4 whitespace-nowrap" data-oid="8xntg5-">
                                        <button
                                            className="text-blue-600 hover:text-blue-800 font-medium"
                                            data-oid="gvcx74l"
                                        >
                                            #20251123-812
                                        </button>
                                    </td>
                                    <td
                                        className="px-6 py-4 whitespace-nowrap text-sm text-gray-900"
                                        data-oid="4e95e9v"
                                    >
                                        Suites at Orchard
                                    </td>
                                    <td
                                        className="px-6 py-4 whitespace-nowrap text-sm text-gray-900"
                                        data-oid="zzvgnvn"
                                    >
                                        18/09/2012
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap" data-oid="3i4ylm:">
                                        <div className="flex items-center" data-oid="n7_nzho">
                                            <div
                                                className="w-6 h-6 bg-orange-600 rounded-full mr-2"
                                                data-oid=".thaypv"
                                            ></div>
                                            <span
                                                className="text-sm text-gray-900"
                                                data-oid="gc3wv_t"
                                            >
                                                Ba Eun An
                                            </span>
                                        </div>
                                    </td>
                                    <td
                                        className="px-6 py-4 whitespace-nowrap text-sm text-gray-900"
                                        data-oid="ru1z7ek"
                                    >
                                        Paris, FR
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap" data-oid="airy6ow">
                                        <span
                                            className="px-2 py-1 text-xs font-medium bg-green-100 text-green-800 rounded-full"
                                            data-oid="l5-at4c"
                                        >
                                            In Progress
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap" data-oid=":g:p5pq">
                                        <button
                                            className="text-blue-600 hover:text-blue-800 text-sm"
                                            data-oid="-7hslsi"
                                        >
                                            View Details
                                        </button>
                                    </td>
                                </tr>
                                <tr className="hover:bg-gray-50" data-oid="wi9uogc">
                                    <td className="px-6 py-4 whitespace-nowrap" data-oid="x0izv25">
                                        <button
                                            className="text-blue-600 hover:text-blue-800 font-medium"
                                            data-oid="v6aq7h:"
                                        >
                                            #20356567-019
                                        </button>
                                    </td>
                                    <td
                                        className="px-6 py-4 whitespace-nowrap text-sm text-gray-900"
                                        data-oid="oor1tz9"
                                    >
                                        YG - Yunnan Gardens
                                    </td>
                                    <td
                                        className="px-6 py-4 whitespace-nowrap text-sm text-gray-900"
                                        data-oid="jdttkl5"
                                    >
                                        16/08/2023
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap" data-oid="ee_7pcm">
                                        <div className="flex items-center" data-oid="pzt72-3">
                                            <div
                                                className="w-6 h-6 bg-yellow-400 rounded-full mr-2"
                                                data-oid="x4n:vg1"
                                            ></div>
                                            <span
                                                className="text-sm text-gray-900"
                                                data-oid="ect_r0x"
                                            >
                                                Marie Smith
                                            </span>
                                        </div>
                                    </td>
                                    <td
                                        className="px-6 py-4 whitespace-nowrap text-sm text-gray-900"
                                        data-oid="k963u1r"
                                    >
                                        San Jose, CR
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap" data-oid="loven:2">
                                        <span
                                            className="px-2 py-1 text-xs font-medium bg-yellow-100 text-yellow-800 rounded-full"
                                            data-oid="k6fk_la"
                                        >
                                            On Hold
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap" data-oid="xant6ju">
                                        <button
                                            className="text-blue-600 hover:text-blue-800 text-sm"
                                            data-oid="5wup2pk"
                                        >
                                            View Details
                                        </button>
                                    </td>
                                </tr>
                                <tr className="hover:bg-gray-50" data-oid="85q0vtr">
                                    <td className="px-6 py-4 whitespace-nowrap" data-oid="rcrbq7u">
                                        <button
                                            className="text-blue-600 hover:text-blue-800 font-medium"
                                            data-oid=".cj2qre"
                                        >
                                            #20362387-331
                                        </button>
                                    </td>
                                    <td
                                        className="px-6 py-4 whitespace-nowrap text-sm text-gray-900"
                                        data-oid="hodwfan"
                                    >
                                        TC - The Casablanca
                                    </td>
                                    <td
                                        className="px-6 py-4 whitespace-nowrap text-sm text-gray-900"
                                        data-oid="39c5b0n"
                                    >
                                        16/09/2023
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap" data-oid="y6pofsp">
                                        <div className="flex items-center" data-oid="ps8wax:">
                                            <div
                                                className="w-6 h-6 bg-blue-500 rounded-full mr-2"
                                                data-oid="p1uw3-9"
                                            ></div>
                                            <span
                                                className="text-sm text-gray-900"
                                                data-oid="lz02pp8"
                                            >
                                                Gabriel Mitchell
                                            </span>
                                        </div>
                                    </td>
                                    <td
                                        className="px-6 py-4 whitespace-nowrap text-sm text-gray-900"
                                        data-oid="2p-cbke"
                                    >
                                        Ho Chi Minh, VT
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap" data-oid="tyh1_gz">
                                        <span
                                            className="px-2 py-1 text-xs font-medium bg-green-100 text-green-800 rounded-full"
                                            data-oid="c7ze5it"
                                        >
                                            In Progress
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap" data-oid="a0bealo">
                                        <button
                                            className="text-blue-600 hover:text-blue-800 text-sm"
                                            data-oid="j-9mb2j"
                                        >
                                            View Details
                                        </button>
                                    </td>
                                </tr>
                                <tr className="hover:bg-gray-50" data-oid="if6emqc">
                                    <td className="px-6 py-4 whitespace-nowrap" data-oid="_qmem2l">
                                        <button
                                            className="text-blue-600 hover:text-blue-800 font-medium"
                                            data-oid="da6mx.k"
                                        >
                                            #20352373-391
                                        </button>
                                    </td>
                                    <td
                                        className="px-6 py-4 whitespace-nowrap text-sm text-gray-900"
                                        data-oid="6dk-.es"
                                    >
                                        OP - One Peninsula
                                    </td>
                                    <td
                                        className="px-6 py-4 whitespace-nowrap text-sm text-gray-900"
                                        data-oid="rcajqc:"
                                    >
                                        16/08/2022
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap" data-oid="xl9rh:_">
                                        <div className="flex items-center" data-oid="m8wf-ek">
                                            <div
                                                className="w-6 h-6 bg-blue-500 rounded-full mr-2"
                                                data-oid="ye5b_k-"
                                            ></div>
                                            <span
                                                className="text-sm text-gray-900"
                                                data-oid="tu::wl4"
                                            >
                                                Anna Johnson
                                            </span>
                                        </div>
                                    </td>
                                    <td
                                        className="px-6 py-4 whitespace-nowrap text-sm text-gray-900"
                                        data-oid="pwnmpz9"
                                    >
                                        Den Haag, NL
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap" data-oid="kp0lr0s">
                                        <span
                                            className="px-2 py-1 text-xs font-medium bg-blue-100 text-blue-800 rounded-full"
                                            data-oid="iuc334b"
                                        >
                                            Completed
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap" data-oid="3q5q_ms">
                                        <button
                                            className="text-blue-600 hover:text-blue-800 text-sm"
                                            data-oid="rk00ftv"
                                        >
                                            View Details
                                        </button>
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>

                    {/* Pagination */}
                    <div className="flex items-center justify-between mt-6" data-oid="vhzgntp">
                        <div className="text-sm text-gray-700" data-oid="elx:_lw">
                            1 to 10 of 8 projects
                        </div>
                        <div className="flex items-center space-x-2" data-oid=".6h1.db">
                            <button
                                className="px-3 py-1 border border-gray-300 rounded-md text-sm hover:bg-gray-50"
                                data-oid="_y1b55n"
                            >
                                1
                            </button>
                            <button
                                className="px-3 py-1 border border-gray-300 rounded-md text-sm hover:bg-gray-50"
                                data-oid="i2fu4fc"
                            >
                                2
                            </button>
                            <button
                                className="px-3 py-1 border border-gray-300 rounded-md text-sm hover:bg-gray-50"
                                data-oid="syvmyah"
                            >
                                3
                            </button>
                            <button
                                className="px-3 py-1 border border-gray-300 rounded-md text-sm hover:bg-gray-50"
                                data-oid="mu-dipu"
                            >
                                4
                            </button>
                            <span className="px-2" data-oid="mv0y069">
                                ...
                            </span>
                            <button
                                className="px-3 py-1 border border-gray-300 rounded-md text-sm hover:bg-gray-50"
                                data-oid="r7ofea3"
                            >
                                10
                            </button>
                            <button
                                className="px-3 py-1 border border-gray-300 rounded-md text-sm hover:bg-gray-50"
                                data-oid="l_y-clp"
                            >
                                →
                            </button>
                        </div>
                    </div>
                </main>
            </div>
        </div>
    );

    // Render current page
    if (currentPage === 'login') {
        return renderLogin();
    } else if (currentPage === 'signup') {
        return renderSignup();
    } else if (currentPage === 'projects') {
        return renderProjects();
    } else {
        return renderDashboard();
    }
}
