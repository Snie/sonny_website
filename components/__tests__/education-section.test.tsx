import { render, screen } from "../../test/utils";
import { EducationSection } from "../education-section";

const CPSA_F =
	"iSAQB® Certified Professional for Software Architecture - Foundation Level (CPSA-F)";
const BADGE_URL = "https://www.certible.com/badge/0b432508-8715-43a7-9af9-615ac9211d34/";

describe("EducationSection", () => {
	it("renders heading 'Education'", () => {
		render(<EducationSection />);
		expect(screen.getByRole("heading", { name: "Education" })).toBeInTheDocument();
	});

	it("renders degree and certification titles", () => {
		render(<EducationSection />);
		expect(screen.getByText(CPSA_F)).toBeInTheDocument();
		expect(screen.getByText("M.Sc Master of Science in Informatics")).toBeInTheDocument();
		expect(screen.getByText("B.Sc Bachelor of Science in Informatics")).toBeInTheDocument();
	});

	it("renders institution names", () => {
		render(<EducationSection />);
		expect(screen.getAllByText("Università della Svizzera italiana (USI)")).toHaveLength(2);
		expect(screen.getByText("Certible GmbH")).toBeInTheDocument();
	});

	it("links the certification to its verification badge in a new tab", () => {
		render(<EducationSection />);
		const links = screen.getAllByRole("link", { name: "Verify credential" });
		expect(links).toHaveLength(1);
		expect(links[0]).toHaveAttribute("href", BADGE_URL);
		expect(links[0]).toHaveAttribute("target", "_blank");
		expect(links[0]).toHaveAttribute("rel", "noopener noreferrer");
	});

	it("omits degree-only fields for the certification", () => {
		render(<EducationSection />);
		expect(screen.getAllByText("Thesis:", { exact: false })).toHaveLength(2);
		expect(screen.getAllByText("Grade:", { exact: false })).toHaveLength(2);
	});
});
