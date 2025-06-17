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

                <nav className="mt-8" data-oid="e6ifb1t">
                    <div className="px-4 space-y-2" data-oid="bnr5pif">
                        {sidebarItems.map((item) => (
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
                            </button>
                        ))}
                    </div>
                </nav>
            </div>

            {/* Main Content */}
            <div className="flex-1 overflow-hidden" data-oid="ctdpxr0">
                {/* Header */}
                <header className="bg-white shadow-sm border-b border-gray-200" data-oid="24c6t3.">
                    <div className="px-6 py-4 flex items-center justify-between" data-oid="8yl5h2u">
                        <div data-oid="3xdf:uv">
                            <h1 className="text-2xl font-bold text-gray-900" data-oid="1qo03d1">
                                My Projects
                            </h1>
                            <p className="text-gray-600" data-oid="3w3hg1a">
                                Manage and organize your document projects
                            </p>
                        </div>
                        <button
                            className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors"
                            data-oid="upl:ufd"
                        >
                            + New Project
                        </button>
                    </div>
                </header>

                {/* Projects Content */}
                <main className="p-6" data-oid="o_oru0u">
                    {/* Search */}
                    <div className="mb-6" data-oid="bej_x7:">
                        <input
                            type="text"
                            placeholder="Search projects..."
                            className="w-full max-w-md px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            data-oid="cp-o.eo"
                        />
                    </div>

                    {/* Projects Grid */}
                    {projects.length > 0 ? (
                        <div
                            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
                            data-oid="i7np.0m"
                        >
                            {projects.map((project) => (
                                <div
                                    key={project.id}
                                    className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow"
                                    data-oid="re7kp3:"
                                >
                                    <h3
                                        className="text-lg font-semibold text-gray-900 mb-2"
                                        data-oid=":r2f2ez"
                                    >
                                        {project.name}
                                    </h3>
                                    <p className="text-gray-600 text-sm mb-4" data-oid="bett76k">
                                        {project.description}
                                    </p>
                                    <p className="text-xs text-gray-500 mb-4" data-oid="vynh33g">
                                        Last updated: {project.lastUpdated}
                                    </p>

                                    <div className="flex space-x-2" data-oid="gcpzy58">
                                        <button
                                            className="flex-1 px-3 py-2 border border-blue-600 text-blue-600 rounded-md hover:bg-blue-50 transition-colors text-sm"
                                            data-oid="2490zun"
                                        >
                                            Open
                                        </button>
                                        <button
                                            className="flex-1 px-3 py-2 border border-red-600 text-red-600 rounded-md hover:bg-red-50 transition-colors text-sm"
                                            data-oid="4m7h:hx"
                                        >
                                            Delete
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="text-center py-12" data-oid="hnhr38k">
                            <div className="text-6xl text-gray-300 mb-4" data-oid="jpe_h20">
                                📁
                            </div>
                            <h3
                                className="text-lg font-medium text-gray-900 mb-2"
                                data-oid="g_c.e4j"
                            >
                                No projects yet
                            </h3>
                            <p className="text-gray-600 mb-6" data-oid="w1a:ho2">
                                You have no projects yet. Start by creating a new one.
                            </p>
                            <button
                                className="bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700 transition-colors"
                                data-oid="qee-dww"
                            >
                                Create Your First Project
                            </button>
                        </div>
                    )}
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
