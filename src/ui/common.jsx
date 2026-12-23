export const btn = 'rounded border border-slate-700 bg-slate-800 px-2.5 py-1 text-xs font-medium text-slate-200 hover:bg-slate-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-400';
export const btnOn = 'rounded border border-blue-500 bg-blue-600 px-2.5 py-1 text-xs font-medium text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-300';

// Input angka terkontrol
export function Num({ label, value, onChange, step = 0.1, min }) {
	return (
		<label className='flex items-center gap-1 text-xs'>
			<span className='w-3 text-slate-400'>{label}</span>
			<input
				type='number'
				step={step}
				min={min}
				value={Number((value ?? 0).toFixed(3))}
				onChange={(e) => {
					const v = parseFloat(e.target.value);
					if (!Number.isNaN(v)) onChange(v);
				}}
				className='w-full min-w-0 rounded border border-slate-700 bg-slate-900 px-1.5 py-1 text-slate-100'
			/>
		</label>
	);
}
export function Section({ title, children }) {
	return (
		<section className='border-b border-slate-800 p-3'>
			<h3 className='mb-2 text-xs font-semibold text-slate-400'>{title}</h3>
			<div className='space-y-2'>{children}</div>
		</section>
	);
}
